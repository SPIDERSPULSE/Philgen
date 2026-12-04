import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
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

      <ConvertSection
        id="promise"
        eyebrow="Commitment"
        title="Our word on every project"
      >
        <p className="philgen-convert__lead text-center">
          No magic warranties — clear commitments you can hold us to.
        </p>
        <div className="philgen-convert__cta-row">
          <Link className="btn" href="/contact">
            Talk to us
          </Link>
          <Link className="btn philgen-btn-secondary" href="/process">
            See our process
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Fit" title="Who this protects">
        <div className="row">
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <h3>Homeowners</h3>
              <p>Clarity before spend and updates while work is live.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <h3>Businesses</h3>
              <p>Programme honesty so opening dates stay realistic.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <h3>Developers</h3>
              <p>Reporting cadence you can share with investors and partners.</p>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Delivery" title="What we commit to">
        <p className="philgen-convert__lead text-center">{siteConfig.vision}</p>
        <ul className="philgen-convert__list" style={{ maxWidth: 720, margin: "0 auto" }}>
          {commitments.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Boundaries" title="What we also make clear">
        <div className="philgen-convert__card" style={{ maxWidth: 720, margin: "0 auto" }}>
          <p>
            Manufacturer warranties on materials pass through from suppliers.
            Contractual defect periods are defined in your signed agreement.
          </p>
          <p className="mb-0">
            We only accept scopes we are qualified to deliver — and we say no
            early when that is the honest answer.
          </p>
        </div>
      </ConvertSection>

      <ConvertCloseCta
        title="Hold us to this on your next project"
        body="Start with a consultation — we put scope, cadence, and commitments in writing."
      />
    </>
  );
}
