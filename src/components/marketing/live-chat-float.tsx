"use client";

import Link from "next/link";

/** Live chat — left stack, above Get a Quote. */
export function LiveChatFloat() {
  return (
    <Link
      href="/contact?intent=chat"
      className="philgen-livechat-float"
      aria-label="Start live chat"
      title="Live chat"
    >
      <i className="fas fa-comments" aria-hidden />
      <span className="philgen-livechat-float__label">Chat</span>
    </Link>
  );
}
