"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getConsent } from "@/lib/track";

const SESSION_KEY = "philgen_intent_nudge";
const SHOW_AFTER_MS = 18000;
const HIDE_AFTER_MS = 8000;

const copy: Record<string, { title: string; body: string; href: string; cta: string }> = {
  drawings: {
    title: "Need drawings before you build?",
    body: "Starter packs begin at KSh 5,000. Send a sketch and we will list the sheets.",
    href: "/contact?service=drawings&intent=quote",
    cta: "Price my drawings",
  },
  quote: {
    title: "Want a clear quote for this work?",
    body: "Tell us the plot and the scope. We reply with the next step, usually within a day.",
    href: "/contact?intent=quote",
    cta: "Ask for a quote",
  },
  estimator: {
    title: "Ready to turn this estimate into a site visit?",
    body: "The calculator is a guide. A short call or visit locks the real scope.",
    href: "/contact?intent=quote",
    cta: "Book the next step",
  },
};

function intentFor(path: string) {
  if (path.startsWith("/services/drawings")) return "drawings";
  if (path.startsWith("/estimator") || path.startsWith("/construction-cost-kenya")) return "estimator";
  if (path.startsWith("/services") || path.startsWith("/for-")) return "quote";
  return null;
}

/** A quiet, intent-based prompt. It leaves on its own if nobody taps it. */
export function IntentNudge() {
  const pathname = usePathname();
  const intent = intentFor(pathname);
  const [open, setOpen] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    setOpen(false);
    setHeld(false);
    if (!intent) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      return;
    }

    let show = 0;
    const arm = () => {
      if (!getConsent()) return;
      window.clearTimeout(show);
      show = window.setTimeout(function reveal() {
        // Wait while the visitor is chatting, browsing the menu or viewing a preview.
        if (document.querySelector("dialog[open], .pg-beryl, body.philgen-menu-open")) {
          show = window.setTimeout(reveal, 4000);
          return;
        }
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          /* ignore */
        }
        setOpen(true);
      }, SHOW_AFTER_MS);
    };

    arm();
    window.addEventListener("philgen:consent-accepted", arm);
    window.addEventListener("philgen:consent-rejected", arm);
    return () => {
      window.clearTimeout(show);
      window.removeEventListener("philgen:consent-accepted", arm);
      window.removeEventListener("philgen:consent-rejected", arm);
    };
  }, [intent, pathname]);

  useEffect(() => {
    if (!open || held) return;
    const hide = window.setTimeout(() => setOpen(false), HIDE_AFTER_MS);
    return () => window.clearTimeout(hide);
  }, [open, held]);

  if (!open || !intent) return null;
  const item = copy[intent]!;

  return (
    <aside
      className="philgen-intent-nudge"
      role="status"
      onPointerDown={() => setHeld(true)}
      onFocus={() => setHeld(true)}
    >
      <p>
        <strong>{item.title}</strong>
        <span>{item.body}</span>
      </p>
      <div>
        <Link href={item.href} onClick={() => setHeld(true)}>
          {item.cta}
        </Link>
        <button type="button" onClick={() => setOpen(false)}>
          Close
        </button>
      </div>
    </aside>
  );
}
