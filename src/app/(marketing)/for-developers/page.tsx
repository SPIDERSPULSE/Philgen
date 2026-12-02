import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";

export const metadata: Metadata = {
  title: "For Developers",
  description: "Technical oversight and PM for property developers.",
};

export default function ForDevelopersPage() {
  return (
    <>
      <PageHeader title="For Developers" crumb="Developers" />
      <AboveFoldCta
        title="Scale delivery without losing control"
        body="Multi-unit oversight, contractor alignment, and investor-grade reporting."
        primaryHref="/contact"
        primaryLabel="Partner with us"
      />
      <div className="about">
        <div className="container">
          <h3 style={{ color: "#030f27" }}>Where we fit</h3>
          <p>
            Feasibility, supervising main contractors, snag and handover across
            phases — especially when your team is spread across sites.
          </p>
        </div>
      </div>
      <div className="service">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-3">
              <h4 style={{ color: "#030f27" }}>Due diligence</h4>
              <p>
                <Link href="/specialties/pre-purchase-assessment">Pre-purchase assessment</Link>
              </p>
            </div>
            <div className="col-md-4 mb-3">
              <h4 style={{ color: "#030f27" }}>PMO support</h4>
              <p>
                <Link href="/services/project-management">Project management</Link>
              </p>
            </div>
            <div className="col-md-4 mb-3">
              <h4 style={{ color: "#030f27" }}>Site eyes</h4>
              <p>
                <Link href="/services/site-supervision">Site supervision</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="about" style={{ paddingBottom: 45 }}>
        <div className="container text-center">
          <Link className="btn" href="/locations">
            Service areas
          </Link>
        </div>
      </div>
    </>
  );
}