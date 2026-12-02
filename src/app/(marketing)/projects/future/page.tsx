import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { ProjectsCtaBand } from "@/components/marketing/projects-cta-band";
import { futurePipeline } from "@/lib/projects";

export function generateMetadata(): Metadata {
  return {
    title: "Future Projects",
    description:
      "Upcoming Philgen construction and supervision pipeline — reserve programme capacity for Nairobi-area builds and renovations.",
  };
}

export default function FutureProjectsPage() {
  return (
    <>
      <PageHeader title="Future Projects" crumb="Projects" />
      <AboveFoldCta
        title="Pipeline slots — book before the cranes move"
        body="We publish indicative upcoming work so owners know when we have capacity. Secure a consultation early to hold a programme window."
        primaryHref="/contact"
        primaryLabel="Reserve consultation"
        secondaryHref="/estimator"
        secondaryLabel="Model your budget"
      />

      <div className="service">
        <div className="container">
          <div className="section-header text-center">
            <p>Pipeline</p>
            <h2>Upcoming programmes</h2>
          </div>
          <div className="row">
            {futurePipeline.map((item) => (
              <div className="col-md-4 mb-4" key={item.title}>
                <div
                  className="h-100"
                  style={{ background: "#fff", borderTop: "3px solid #030f27" }}
                >
                  <div style={{ height: 160, overflow: "hidden" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt=""
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div className="p-4">
                    <h3 style={{ fontSize: 20, color: "#030f27" }}>{item.title}</h3>
                    <p className="mb-1">
                      <strong>{item.area}</strong> · {item.eta}
                    </p>
                    <p className="mb-0">{item.note}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="about-text text-center" style={{ maxWidth: 720, margin: "0 auto" }}>
            <p>
              Pipeline entries are indicative — timelines shift when permits, materials, or client
              decisions move. We confirm committed start dates only after consultation, scope
              sign-off, and any required approvals.
            </p>
            <Link href="/process">See our delivery process</Link>
          </div>
        </div>
      </div>

      <ProjectsCtaBand />
    </>
  );
}