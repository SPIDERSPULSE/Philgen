"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/site";

const telHref = `tel:${siteConfig.phoneDisplay.replace(/[^\d+]/g, "")}`;

export function StickyQuoteCta() {
  return (
    <div className="philgen-mobile-sticky-cta d-lg-none" aria-label="Quick contact">
      <a href={telHref}>
        <i className="fa fa-phone-alt" aria-hidden /> Call
      </a>
      <Link href="/contact">
        <i className="fa fa-file-invoice" aria-hidden /> Get Quote
      </Link>
    </div>
  );
}