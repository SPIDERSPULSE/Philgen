"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { siteConfig } from "@/lib/site";

const STORAGE_KEY = "philgen_welcome_seen";
const AUTO_MS = 3000;

export function WelcomeOverlay() {
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const interacted = useRef(false);
  const titleId = useId();
  const descId = useId();

  const dismiss = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
    setLeaving(true);
    window.setTimeout(() => setOpen(false), 480);
  }, []);

  useEffect(() => {
    // People arriving from a search result or an advert go straight to the page they asked for.
    const { pathname, search } = window.location;
    if (pathname !== "/" || search || document.referrer) return;
    try {
      if (localStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      /* show anyway */
    }
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open || leaving) return;
    const timer = window.setTimeout(() => {
      if (!interacted.current) dismiss();
    }, AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [open, leaving, dismiss]);

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusables = () =>
      dialog
        ? Array.from(
            dialog.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          ).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1)
        : [];

    focusables()[0]?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        dismiss();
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
  }, [open, dismiss]);

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      className={`philgen-welcome${leaving ? " is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descId}
      onPointerDown={() => {
        interacted.current = true;
      }}
    >
      <div className="philgen-welcome__liquid" aria-hidden>
        <span className="philgen-welcome__blob philgen-welcome__blob--a" />
        <span className="philgen-welcome__blob philgen-welcome__blob--b" />
        <span className="philgen-welcome__blob philgen-welcome__blob--c" />
      </div>

      <div className="philgen-welcome__inner">
        <p className="philgen-welcome__brand" id={titleId}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/philgen-lockup.webp" width={640} height={381} alt="Philgen" />
        </p>
        <p className="philgen-welcome__tagline" id={descId}>
          {siteConfig.tagline}
        </p>
        <Link
          href="/contact?intent=quote"
          className="philgen-welcome__cta philgen-welcome__cta--primary"
          onClick={dismiss}
        >
          Get a Quote
        </Link>
        <button type="button" className="philgen-welcome__skip" onClick={dismiss}>
          Enter site
        </button>
      </div>
    </div>
  );
}
