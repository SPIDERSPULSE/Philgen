"use client";

import { siteConfig } from "@/lib/site";

/** One-tap call float — high-converting for mobile visitors. */
export function LiveChatFloat() {
  const telHref = `tel:${siteConfig.phone.replace(/[\s-]/g, "")}`;

  return (
    <a
      href={telHref}
      className="philgen-livechat-float philgen-call-float"
      aria-label={`Call Philgen at ${siteConfig.phoneDisplay}`}
      title={`Call ${siteConfig.phoneDisplay}`}
    >
      <i className="fas fa-phone-alt" aria-hidden />
      <span className="philgen-livechat-float__label">Call</span>
    </a>
  );
}
