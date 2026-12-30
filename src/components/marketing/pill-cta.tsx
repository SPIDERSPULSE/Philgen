import Link from "next/link";
import type { ReactNode } from "react";

type Tone = "dark" | "light" | "accent" | "header";

/** Pill call-to-action with an inner label and a double-chevron end cap. */
export function PillCta({
  href,
  children,
  tone = "dark",
  className = "",
  onClick,
}: {
  href: string;
  children: ReactNode;
  tone?: Tone;
  className?: string;
  onClick?: () => void;
}) {
  const classes = `pg-pill pg-pill--${tone} ${className}`.trim();
  const content = (
    <>
      <span className="pg-pill__label">{children}</span>
      <span className="pg-pill__cap" aria-hidden>
        <svg viewBox="0 0 16 12" width="14" height="11">
          <path
            d="M2 1.5 6.5 6 2 10.5M8.5 1.5 13 6l-4.5 4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </>
  );

  if (/^(mailto:|tel:|https?:)/.test(href)) {
    return (
      <a className={classes} href={href} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <Link className={classes} href={href} onClick={onClick}>
      {content}
    </Link>
  );
}
