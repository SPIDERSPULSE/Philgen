import Link from "next/link";
import { PillCta } from "@/components/marketing/pill-cta";

export function AboveFoldCta({
  title,
  body,
  primaryHref = "/contact",
  primaryLabel = "Get A Quote",
  secondaryHref,
  secondaryLabel,
}: {
  title: string;
  body: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="pg-inline-cta-wrap">
      <div className="pg-shell">
        <div className="pg-inline-cta">
          <div>
            <h2>{title}</h2>
            <p>{body}</p>
          </div>
          <div className="pg-actions">
            <PillCta href={primaryHref}>{primaryLabel}</PillCta>
            {secondaryHref && secondaryLabel ? (
              <Link className="btn philgen-btn-secondary" href={secondaryHref}>
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
