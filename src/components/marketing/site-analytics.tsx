"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { getConsent } from "@/lib/track";

/** First-party visit counts. Runs only after the visitor accepts cookies. */
export function SiteAnalytics() {
  const pathname = usePathname();
  const last = useRef<string | null>(null);

  useEffect(() => {
    const send = () => {
      if (getConsent() !== "accepted" || last.current === pathname) return;
      // document.referrer only describes how the visit started.
      const external = document.referrer && !document.referrer.startsWith(`${location.origin}/`);
      const referrer = last.current === null && external ? document.referrer.slice(0, 300) : "";
      last.current = pathname;
      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: pathname, referrer, event: "page_view" }),
        keepalive: true,
      }).catch(() => {});
    };
    send();
    window.addEventListener("philgen:consent-accepted", send);
    return () => window.removeEventListener("philgen:consent-accepted", send);
  }, [pathname]);

  return null;
}
