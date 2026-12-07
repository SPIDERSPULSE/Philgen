import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";

export const metadata: Metadata = {
  title: "For Developers & Investors",
  description:
    "Technical oversight, PM, and investor-ready reporting for property developers and investors.",
};

export default function ForDevelopersPage() {
  return (
    <>
      <PageHeader title="For Developers & Investors" crumb="Developers" />

      <ConvertSection
        id="promise"
        eyebrow="Developers · Investors"
        title="Scale delivery without losing control"
      >
        <p className="philgen-convert__lead text-center">
          Multi-unit oversight, contractor alignment, and investor-grade
          reporting — especially when your team is spread across sites or buying
          into an active build.
        </p>
        <div className="philgen-convert__cta-row">
          <Link className="btn" href="/contact?intent=quote">
            Partner with us
          </Link>
          <Link
            className="btn philgen-btn-secondary"
            href="/specialties/pre-purchase-assessment"
          >
            Pre-purchase assessment
          </Link>
          <Link className="btn philgen-btn-secondary" href="/locations">
            Service areas
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Fit" title="Where we plug in">
        <div className="philgen-convert__card" style={{ maxWidth: 800, margin: "0 auto" }}>
          <p className="mb-0">
            Feasibility, supervising main contractors, snag and handover across
            phases — with a single Philgen lead owning the reporting cadence.
          </p>
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Delivery" title="Developer service paths">
        <div className="row">
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <h3>Due diligence</h3>
              <p>
                <Link href="/specialties/pre-purchase-assessment">
                  Pre-purchase assessment
                </Link>
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <span className="philgen-convert__path">/services/project-management</span>
              <h3>PMO support</h3>
              <p>
                <Link href="/services/project-management">Project management</Link>
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <span className="philgen-convert__path">/services/supervision</span>
              <h3>Site eyes</h3>
              <p>
                <Link href="/services/supervision">Site supervision</Link>
              </p>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Proof" title="Reporting you can share">
        <div className="row">
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <h3>Progress photos</h3>
              <p>Weekly visual evidence from the ground.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <h3>Risk flags</h3>
              <p>Issues raised early — while they are still cheap to fix.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <h3>Handover packs</h3>
              <p>Snag lists and practical completion checks per phase.</p>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertCloseCta
        title="Brief us on your pipeline"
        body="Tell us units, locations, and programme pressure — we propose the right oversight model."
        primaryHref="/contact?intent=quote"
        primaryLabel="Partner with us"
        secondaryHref="/specialties/pre-purchase-assessment"
        secondaryLabel="Investor due diligence"
      />
    </>
  );
}
