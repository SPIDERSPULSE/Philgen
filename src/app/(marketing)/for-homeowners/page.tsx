import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";

export const metadata: Metadata = {
  title: "For Homeowners",
  description: "Construction oversight and renovation support for homeowners.",
};

export default function ForHomeownersPage() {
  return (
    <>
      <PageHeader title="For Homeowners" crumb="Homeowners" />
      <AboveFoldCta
        title="Your home, your investment — protected"
        body="From extensions to full renovations, we keep contractors aligned and budgets visible."
        primaryHref="/estimator"
        primaryLabel="Estimate cost"
        secondaryHref="/contact"
        secondaryLabel="Get quote"
      />
      <div className="about">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h3 style={{ color: "#030f27" }}>Common projects</h3>
              <p>Extensions, renovations, supervision when you travel, snag support.</p>
            </div>
            <div className="col-md-6">
              <h3 style={{ color: "#030f27" }}>How we help</h3>
              <p>Feasibility, contractor vetting, weekly site reports, handover checks.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="service">
        <div className="container">
          <div className="section-header text-center">
            <p>Guides</p>
            <h2>Start here</h2>
          </div>
          <p className="text-center">
            <Link href="/specialties/residential-renovation">Residential renovation</Link>
            {" · "}
            <Link href="/specialties/remote-supervision">Remote supervision</Link>
            {" · "}
            <Link href="/toolkit/planning-checklist">Planning checklist</Link>
          </p>
        </div>
      </div>
      <div className="about" style={{ paddingBottom: 45 }}>
        <div className="container text-center">
          <Link className="btn" href="/faq">
            Homeowner FAQ
          </Link>
        </div>
      </div>
    </>
  );
}