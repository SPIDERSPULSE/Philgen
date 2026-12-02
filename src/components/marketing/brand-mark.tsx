"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/site";

/** Construction-styled animated Philgen wordmark + tagline */
export function BrandMark({
  compact = false,
  showTagline = true,
}: {
  compact?: boolean;
  showTagline?: boolean;
}) {
  return (
    <Link
      href="/"
      className={`philgen-brand-mark${compact ? " is-compact" : ""}`}
    >
      <span className="philgen-brand-mark__row">
        <span className="philgen-brand-mark__beam" aria-hidden />
        <span className="philgen-brand-mark__crane" aria-hidden>
          <span className="philgen-brand-mark__hook" />
        </span>
        <span className="philgen-brand-mark__text">
          <span className="philgen-brand-mark__phil">Phil</span>
          <span className="philgen-brand-mark__gen">gen</span>
        </span>
        <span className="philgen-brand-mark__hardhat" aria-hidden />
      </span>
      {showTagline ? (
        <span className="philgen-brand-mark__tagline">{siteConfig.tagline}</span>
      ) : null}
    </Link>
  );
}
