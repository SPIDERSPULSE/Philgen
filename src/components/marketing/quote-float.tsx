"use client";

import Link from "next/link";

/** Floating Get a Quote — sits under live chat on the left. */
export function QuoteFloat() {
  return (
    <Link
      href="/contact?intent=quote"
      className="philgen-quote-float"
      aria-label="Get a quote"
      title="Get a Quote"
    >
      <i className="fas fa-file-invoice" aria-hidden />
      <span>Quote</span>
    </Link>
  );
}
