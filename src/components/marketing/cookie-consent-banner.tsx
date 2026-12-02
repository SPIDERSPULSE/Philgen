"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "philgen_cookie_consent";
const AUTO_MS = 5000;

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const interacted = useRef(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) !== "accepted") {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      if (!interacted.current) setVisible(false);
    }, AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [visible]);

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
      onPointerDown={() => {
        interacted.current = true;
      }}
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