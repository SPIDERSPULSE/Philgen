"use client";

import { trackLead } from "@/lib/track";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";

const SESSION_KEY = "philgen_exit_intent_shown";
const AUTO_DISMISS_MS = 5000;

export function ExitIntentPopup() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [interacted, setInteracted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descId = useId();

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      return;
    }

    let mobileTimer: ReturnType<typeof setTimeout> | undefined;
    let armed = true;

    function show(force = false) {
      if (!armed && !force) return;
      armed = false;
      try {
        if (!force && sessionStorage.getItem(SESSION_KEY) === "1") return;
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
      setOpen(true);
    }

    function onMouseLeave(e: MouseEvent) {
      // Exit toward the top of the viewport (common abandon path)
      if (e.clientY <= 8) show();
    }

    // Fallback when documentElement mouseleave is flaky (some browsers / iframes)
    function onMouseOut(e: MouseEvent) {
      if (e.clientY > 0) return;
      if (e.relatedTarget) return;
      show();
    }

    const isCoarse =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;

    if (isCoarse) {
      mobileTimer = setTimeout(show, 45_000);
    } else {
      document.documentElement.addEventListener("mouseleave", onMouseLeave);
      document.addEventListener("mouseout", onMouseOut);
    }

    // QA: ?exitIntent=1 always opens (even if already shown this session)
    try {
      if (new URLSearchParams(window.location.search).get("exitIntent") === "1") {
        show(true);
      }
    } catch {
      /* ignore */
    }

    return () => {
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseout", onMouseOut);
      if (mobileTimer) clearTimeout(mobileTimer);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusables = () =>
      dialog
        ? Array.from(
            dialog.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          )
        : [];

    focusables()[0]?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        }
      } else if (document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused.current?.focus?.();
    };
  }, [open, close]);

  useEffect(() => {
    if (!open || interacted || done) return;
    const timer = setTimeout(() => close(), AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [open, interacted, done, close]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setInteracted(true);
    setBusy(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(form.get("name") || ""),
          email: String(form.get("email") || ""),
          phone: String(form.get("phone") || ""),
          timeline: String(form.get("timeline") || ""),
          source: "exit-intent",
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) throw new Error(data.error || "Could not subscribe");
      setDone(true);
      trackLead("planning-pack");
      setTimeout(close, 1800);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  if (!open) return null;

  return (
    <div className="philgen-exit-intent" role="presentation">
      <div
        className="philgen-exit-intent__backdrop"
        onClick={close}
        aria-hidden
      />
      <div
        ref={dialogRef}
        className="philgen-exit-intent__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        onMouseEnter={() => setInteracted(true)}
        onPointerDown={() => setInteracted(true)}
        onKeyDownCapture={(e) => {
          // Real typing / tabbing in the form cancels auto-dismiss; ignore initial programmatic focus
          if (e.key === "Tab" || e.key.length === 1 || e.key === "Backspace") {
            setInteracted(true);
          }
        }}
      >
        <button
          type="button"
          className="philgen-exit-intent__close"
          onClick={close}
          aria-label="Close newsletter popup"
        >
          <span aria-hidden>×</span>
          <span className="philgen-exit-intent__close-label">Close</span>
        </button>

        <div className="philgen-exit-intent__media">
          <Image
            src="/images/site/hero-exit.jpg"
            alt="Philgen construction project in progress"
            fill
            sizes="(max-width: 640px) 100vw, 280px"
            className="philgen-exit-intent__img"
            priority
          />
        </div>

        <div className="philgen-exit-intent__body">
          {done ? (
            <>
              <h2 id={titleId}>You&apos;re on the list</h2>
              <p id={descId}>
                We&apos;ll send the build-ready planning pack shortly.
              </p>
            </>
          ) : (
            <>
              <p className="philgen-exit-intent__eyebrow">For serious planners</p>
              <h2 id={titleId}>Get the Build-Ready Planning Pack</h2>
              <p id={descId}>
                For homeowners and property owners preparing a real project —
                checklist, budget ranges, and contractor questions before you
                spend.
              </p>

              <form className="philgen-exit-intent__form" onSubmit={onSubmit}>
                <label>
                  <span>Full name</span>
                  <input name="name" type="text" required maxLength={200} autoComplete="name" />
                </label>
                <label>
                  <span>Work email</span>
                  <input name="email" type="email" required maxLength={320} autoComplete="email" />
                </label>
                <label>
                  <span>Phone</span>
                  <input name="phone" type="tel" maxLength={50} autoComplete="tel" />
                </label>
                <label>
                  <span>When do you plan to start?</span>
                  <select name="timeline" required defaultValue="">
                    <option value="" disabled>
                      Select timeline
                    </option>
                    <option value="0-3 months">Within 3 months</option>
                    <option value="3-6 months">3–6 months</option>
                    <option value="6-12 months">6–12 months</option>
                    <option value="Exploring / budgeting">Exploring / budgeting</option>
                  </select>
                </label>
                {error ? <p className="philgen-exit-intent__error">{error}</p> : null}
                <button type="submit" className="philgen-exit-intent__submit" disabled={busy}>
                  {busy ? "Sending…" : "Send me the pack"}
                </button>
                <p className="philgen-exit-intent__alt">
                  Ready now?{" "}
                  <a href="/contact?intent=quote" onClick={close}>
                    Request a free quote
                  </a>
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
