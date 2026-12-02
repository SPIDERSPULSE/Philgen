import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { processSteps } from "@/lib/marketing-content";

export const metadata: Metadata = {
  title: "Our Process",
  description: "How Philgen consults, plans, builds, and hands over projects.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHeader title="Our Process" crumb="Process" />
      <AboveFoldCta
        title="Predictable delivery, clear communication"
        body="Five stages from first call to practical completion."
        primaryHref="/contact"
        primaryLabel="Book consultation"
      />
      <div className="service">
        <div className="container">
          <div className="section-header text-center">
            <p>Method</p>
            <h2>How we work</h2>
          </div>
          <div className="row">
            {processSteps.map((step, i) => (
              <div className="col-md-4 mb-4" key={step.title}>
                <div
                  className="p-4 h-100"
                  style={{ background: "#fff", borderTop: "3px solid #fdbe33" }}
                >
                  <span style={{ color: "#fdbe33", fontWeight: 700 }}>0{i + 1}</span>
                  <h3 style={{ fontSize: 20, color: "#030f27" }}>{step.title}</h3>
                  <p className="mb-0">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="about" style={{ paddingBottom: 45 }}>
        <div className="container text-center">
          <Link className="btn" href="/guarantee">
            Read our guarantee
          </Link>
        </div>
      </div>
    </>
  );
}