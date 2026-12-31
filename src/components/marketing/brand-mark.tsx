import Link from "next/link";
import { siteConfig } from "@/lib/site";

/** Philgen logo: the compact horizontal version, or the full lockup with its descriptor. */
export function BrandMark({
  variant = "horizontal",
  href = "/",
}: {
  variant?: "horizontal" | "lockup";
  href?: string;
}) {
  const lockup = variant === "lockup";
  return (
    <Link href={href} className={`pg-brand pg-brand--${variant}`} aria-label={`${siteConfig.name} home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={lockup ? "/brand/philgen-lockup.webp" : "/brand/philgen-horizontal.webp"}
        width={lockup ? 640 : 605}
        height={lockup ? 381 : 96}
        alt=""
        loading={lockup ? "lazy" : undefined}
      />
    </Link>
  );
}
