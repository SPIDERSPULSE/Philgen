"use client";

import Link from "next/link";

/** Floating Get a Quote — primary mobile action (replaces sticky bar / clutter) */
export function QuoteFloat() {
  return (
    <Link
      href="/contact"
      className="philgen-quote-float d-lg-none"
      aria-label="Get a quote"
      title="Get a Quote"
    >
      <i className="fas fa-file-invoice" aria-hidden />
      <span>Quote</span>
    </Link>
  );
}
