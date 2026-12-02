import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { ProjectsCtaBand } from "@/components/marketing/projects-cta-band";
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
      <AboveFoldCta
        title="Quality you can verify — not just promise"
        body="Our QA rhythm matches Kenyan site realities: rains move dates, trades overlap, and finishes hide poor work. We checkpoint before cover-up and snagging before keys."
        primaryHref="/contact"
        primaryLabel="Book QA walk-through"
        secondaryHref="/estimator"
        secondaryLabel="Estimate your scope"
      />

      <div className="about wow fadeInUp">
        <div className="container">
          <div className="row align-items-center flex-row-reverse">
            <div className="col-lg-5 col-md-6 mb-4 mb-lg-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/about.jpg" alt="Quality checkpoint on site" className="w-100" />
            </div>
            <div className="col-lg-7 col-md-6">
              <div className="section-header text-left">
                <p>Standards</p>
                <h2>Independent eyes before you pay the next draw</h2>
              </div>
              <div className="about-text">
                <p>
                  Whether you hire us for supervision only or full project management, the same QA
                  discipline applies: staged inspections aligned to drawings and spec, written
                  outcomes, and snag tracking through handover.
                </p>
                <p>
                  We coordinate with licensed trades on MEP and structural elements and only sign
                  off stages we are qualified to assess — honest scope, no false certificates.
                </p>
                <Link className="btn" href="/guarantee">
                  Our guarantee
                </Link>{" "}
                <Link className="btn" href="/process" style={{ marginLeft: 8 }}>
                  Delivery process
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="service">
        <div className="container">
          <div className="section-header text-center">
            <p>Checkpoints</p>
            <h2>Stage-gate QA on typical builds</h2>
          </div>
          <div className="row">
            {qaCheckpoints.map((stage) => (
              <div className="col-md-6 mb-4" key={stage.step}>
                <div
                  className="p-4 h-100"
                  style={{ background: "#fff", borderTop: "3px solid #fdbe33" }}
                >
                  <h3 style={{ fontSize: 20, color: "#030f27" }}>{stage.step}</h3>
                  <ul className="mb-0">
                    {stage.checks.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="team" style={{ paddingTop: 45 }}>
        <div className="container">
          <div className="section-header text-center">
            <p>Handover</p>
            <h2>Snagging and keys</h2>
          </div>
          <MotionSafeGrid items={handoverItems} />
          <p className="text-center mt-4 mb-0" style={{ maxWidth: 640, margin: "0 auto" }}>
            Portal clients track open snags online. We do not call a project complete until you
            sign the practical completion list or agree a defined completion plan in writing.
          </p>
        </div>
      </div>

      <ProjectsCtaBand headline="Build once. Hand over right." />
    </>
  );
}

function MotionSafeGrid({ items }: { items: readonly string[] }) {
  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <ul className="text-left" style={{ lineHeight: 1.9 }}>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}