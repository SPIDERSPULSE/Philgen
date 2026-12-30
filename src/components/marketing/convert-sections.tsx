import Link from "next/link";
import type { ReactNode } from "react";
import { PillCta } from "@/components/marketing/pill-cta";

/** Required converting sections — every marketing page uses at least these five. */
export const CONVERT_SECTIONS = [
  "promise",
  "fit",
  "delivery",
  "proof",
  "close",
] as const;

export type ConvertSectionId = (typeof CONVERT_SECTIONS)[number];

const TONE: Record<ConvertSectionId, string> = {
  promise: "philgen-convert philgen-convert--promise",
  fit: "philgen-convert philgen-convert--fit",
  delivery: "philgen-convert philgen-convert--delivery",
  proof: "philgen-convert philgen-convert--proof",
  close: "philgen-convert philgen-convert--close",
};

export function ConvertSection({
  id,
  eyebrow,
  title,
  children,
  className = "",
  align = "center",
}: {
  id: ConvertSectionId;
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  className?: string;
  align?: "center" | "left";
}) {
  return (
    <section
      id={`section-${id}`}
      data-convert-section={id}
      className={`${TONE[id]} ${className}`.trim()}
      aria-labelledby={title ? `heading-${id}` : undefined}
    >
      <div className="container">
        {title ? (
          <div className={`section-header text-${align === "left" ? "left" : "center"}`}>
            <h2 id={`heading-${id}`}>{title}</h2>
          </div>
        ) : eyebrow ? (
          <div className={`section-header text-${align === "left" ? "left" : "center"}`}>
            <h2>{eyebrow}</h2>
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

export function ConvertCloseCta({
  title = "Ready to talk about your site?",
  body = "Tell us the location, scope, and timeline — we reply with clear next steps.",
  primaryHref = "/contact?intent=quote",
  primaryLabel = "Get a free quote",
  secondaryHref = "/estimator",
  secondaryLabel = "Estimate cost",
}: {
  title?: string;
  body?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <ConvertSection id="close" title={title}>
      <p className="philgen-convert__lead text-center">{body}</p>
      <div className="philgen-convert__cta-row text-center">
        <PillCta href={primaryHref} tone="accent">
          {primaryLabel}
        </PillCta>
        {secondaryHref && secondaryLabel ? (
          <Link className="btn philgen-btn-secondary" href={secondaryHref}>
            {secondaryLabel}
          </Link>
        ) : null}
      </div>
    </ConvertSection>
  );
}
