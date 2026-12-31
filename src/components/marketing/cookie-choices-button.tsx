"use client";

import { OPEN_COOKIE_CHOICES } from "@/components/marketing/cookie-consent-banner";

export function CookieChoicesButton() {
  return (
    <button
      type="button"
      className="btn"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_CHOICES))}
    >
      Change my cookie choice
    </button>
  );
}
