import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";

export const metadata: Metadata = {
  title: "For Businesses",
  description: "Commercial fit-out and project management for businesses.",
};

export default function ForBusinessesPage() {
  return (
    <>
      <PageHeader title="For Businesses" crumb="Businesses" />
      <AboveFoldCta
        title="Open on time, with fewer surprises"
        body="Programme management for offices, retail, and light industrial fit-outs."
        primaryHref="/contact"
        primaryLabel="Discuss programme"
      />
      <div className="about">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h3 style={{ color: "#030f27" }}>Fit-outs & refurb</h3>
              <p>Coordinate trades, approvals, and landlord requirements.</p>
            </div>
            <div className="col-md-6">
              <h3 style={{ color: "#030f27" }}>Reporting</h3>
              <p>Executive-friendly progress summaries and risk flags.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="service">
        <div className="container text-center">
          <Link href="/specialties/commercial-fit-out">Commercial fit-out specialty</Link>
          {" · "}
          <Link href="/services/project-management">Project management</Link>
        </div>
      </div>
      <div className="about" style={{ paddingBottom: 45 }}>
        <div className="container text-center">
          <Link className="btn" href="/portfolio">
            See project types
          </Link>
        </div>
      </div>
    </>
  );
}