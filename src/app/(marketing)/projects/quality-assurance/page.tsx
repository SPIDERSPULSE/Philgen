import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { qaCheckpoints } from "@/lib/projects";

export function generateMetadata(): Metadata {
  return {
    title: "Quality Assurance",
    description:
      "Philgen construction QA — staged checkpoints, snag lists, and handover sign-off for Nairobi builds, renovations, and supervision clients.",
  };
}

const handoverItems = [
  "Snag list with photos and responsible party",
  "Practical completion walk-through with client",
  "Maintenance notes for Kenyan climate (drainage, paint, waterproofing)",
  "Warranty and workmanship cover summary in plain language",
] as const;

export default function QualityAssurancePage() {
  return (
    <>
      <PageHeader title="Quality Assurance" crumb="Projects" />

      <ConvertSection
        id="promise"
        eyebrow="Quality"
        title="Quality you can verify — not just promise"
      >
        <p className="philgen-convert__lead text-center">
          Our QA rhythm matches Kenyan site realities: rains move dates, trades
          overlap, and finishes hide poor work. We checkpoint before cover-up and
          snagging before keys.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Book QA walk-through
          </Link>
          <Link className="btn philgen-btn-secondary" href="/estimator">
            Estimate your scope
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Standards" title="Independent eyes before you pay the next draw">
        <div className="row align-items-center flex-row-reverse">
          <div className="col-lg-5 col-md-6 mb-4 mb-lg-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/about.jpg" alt="Quality checkpoint on site" className="w-100" />
          </div>
          <div className="col-lg-7 col-md-6">
            <p>
              Whether you hire us for supervision only or full project management,
              the same QA discipline applies: staged inspections aligned to
              drawings and spec, written outcomes, and snag tracking through
              handover.
            </p>
            <p className="mb-0">
              We coordinate with licensed trades on MEP and structural elements and
              only sign off stages we are qualified to assess — honest scope, no
              false certificates.
            </p>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Checkpoints" title="Stage-gate QA on typical builds">
        <div className="row">
          {qaCheckpoints.map((stage) => (
            <div className="col-md-6 mb-4" key={stage.step}>
              <div className="philgen-convert__card h-100">
                <h3 style={{ fontSize: 20 }}>{stage.step}</h3>
                <ul className="philgen-convert__list mb-0">
                  {stage.checks.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Handover" title="Snagging and keys">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <ul className="philgen-convert__list">
              {handoverItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="text-center mt-4 mb-0" style={{ maxWidth: 640, margin: "1rem auto 0" }}>
              Portal clients track open snags online. We do not call a project
              complete until you sign the practical completion list or agree a
              defined completion plan in writing.
            </p>
            <p className="text-center mt-3 mb-0">
              <Link href="/guarantee">Our guarantee</Link> ·{" "}
              <Link href="/process">Delivery process</Link>
            </p>
          </div>
        </div>
      </ConvertSection>

      <ConvertCloseCta title="Build once. Hand over right." />
    </>
  );
}