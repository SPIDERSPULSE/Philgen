import Link from "next/link";
import { siteConfig } from "@/lib/site";

/** Philgen wordmark with a structural monogram. */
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
      className={`pg-brand${compact ? " pg-brand--compact" : ""}`}
      aria-label={`${siteConfig.name} home`}
    >
      <svg className="pg-brand__mark" viewBox="0 0 32 32" aria-hidden>
        <path d="M4 28V12.5L16 4l12 8.5V28h-7.5V17.5h-9V28H4Z" fill="currentColor" />
      </svg>
      <span className="pg-brand__copy">
        <span className="pg-brand__name">Philgen</span>
        {showTagline ? <span className="pg-brand__tagline">{siteConfig.tagline}</span> : null}
      </span>
    </Link>
  );
}
