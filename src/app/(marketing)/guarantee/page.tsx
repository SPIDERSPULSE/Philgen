import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Guarantee",
  description: "What Philgen commits to on every engagement.",
};

const commitments = [
  "Honest scope and budget communication before work starts.",
  "Safety-first practices on every site we supervise.",
  "Documented progress updates on the cadence we agree.",
  "Snag tracking through practical completion.",
  "No acceptance of work we are not qualified to deliver.",
] as const;

export default function GuaranteePage() {
  return (
    <>
      <PageHeader title="Our Guarantee" crumb="Guarantee" />
      <AboveFoldCta
        title="Our word on every project"
        body="No magic warranties — clear commitments you can hold us to."
        primaryHref="/contact"
        primaryLabel="Talk to us"
      />
      <div className="about">
        <div className="container">
          <p>{siteConfig.vision}</p>
          <ul>
            {commitments.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p>
            Manufacturer warranties on materials pass through from suppliers.
            Contractual defect periods are defined in your signed agreement.
          </p>
        </div>
      </div>
      <div className="service" style={{ paddingBottom: 45 }}>
        <div className="container text-center">
          <Link className="btn" href="/process">
            See our process
          </Link>
        </div>
      </div>
    </>
  );
}