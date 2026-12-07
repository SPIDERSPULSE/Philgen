"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "philgen_cookie_consent";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) !== "accepted") {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {
      /* ignore */
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className="philgen-cookie-banner"
      role="dialog"
      aria-label="Cookie consent"
    >
      <p>
        We use cookies and similar tech to run this site and improve your
        experience. See our <Link href="/cookies">cookie policy</Link>.
      </p>
      <div className="philgen-cookie-banner__actions">
        <button type="button" className="btn btn-sm" onClick={accept}>
          Accept
        </button>
      </div>
    </div>
  );
}