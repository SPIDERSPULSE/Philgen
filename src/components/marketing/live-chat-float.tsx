"use client";

import Link from "next/link";

/** Desktop live-chat twin to WhatsApp — routes to contact for now. */
export function LiveChatFloat() {
  return (
    <Link
      href="/contact"
      className="philgen-livechat-float"
      aria-label="Start live chat"
      title="Live chat"
    >
      <i className="fas fa-comments" aria-hidden />
    </Link>
  );
}
