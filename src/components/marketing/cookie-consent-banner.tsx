"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CONSENT_KEY, getConsent, startTracking, trackContact, type Consent } from "@/lib/track";

export const OPEN_COOKIE_CHOICES = "philgen:cookie-choices";

/** Asks once, then loads analytics and ad tags only if the visitor said yes. */
export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  /** Kept in memory so an ad click still counts when consent comes a few pages later. */
  const landing = useRef("");

  useEffect(() => {
    landing.current = window.location.search;
    const consent = getConsent();
    if (consent === "accepted") startTracking(landing.current);
    else if (!consent) setVisible(true);

    const reopen = () => setVisible(true);
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.("a")?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) trackContact("phone");
      else if (href.startsWith("mailto:")) trackContact("email");
      else if (href.startsWith("https://wa.me/")) trackContact("whatsapp");
    };
    window.addEventListener(OPEN_COOKIE_CHOICES, reopen);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener(OPEN_COOKIE_CHOICES, reopen);
      document.removeEventListener("click", onClick);
    };
  }, []);

  function choose(value: Consent) {
    const before = getConsent();
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      /* the choice then lasts for this visit only */
    }
    setVisible(false);
    if (value === "accepted") {
      startTracking(landing.current);
      window.dispatchEvent(new Event("philgen:consent-accepted"));
    } else {
      window.dispatchEvent(new Event("philgen:consent-rejected"));
      if (before === "accepted") {
        // Tags already running can only be stopped by loading the page without them.
        document.cookie = "philgen_campaign=; path=/; max-age=0";
        window.location.reload();
      }
    }
  }

  if (!visible) return null;

  return (
    <div className="philgen-cookie-banner" role="dialog" aria-label="Cookie choices">
      <p>
        We need some cookies to run this site. With your permission we also use them to measure
        visits and our adverts. See our <Link href="/cookies">cookie policy</Link>.
      </p>
      <div className="philgen-cookie-banner__actions">
        <button type="button" className="btn btn-sm" onClick={() => choose("accepted")}>
          Accept
        </button>
        <button type="button" className="btn btn-sm" onClick={() => choose("rejected")}>
          Reject
        </button>
      </div>
    </div>
  );
}
