import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";

export const metadata: Metadata = {
  title: "For Businesses",
  description: "Commercial fit-out and project management for businesses.",
};

export default function ForBusinessesPage() {
  return (
    <>
      <PageHeader title="For Businesses" crumb="Businesses" />

      <ConvertSection
        id="promise"
        eyebrow="Businesses"
        title="Open on time, with fewer surprises"
      >
        <p className="philgen-convert__lead text-center">
          Programme management for offices, retail, and light industrial
          fit-outs — one accountable lead for trades, landlord rules, and risk.
        </p>
        <div className="philgen-convert__cta-row">
          <Link className="btn" href="/contact?intent=quote">
            Discuss programme
          </Link>
          <Link className="btn philgen-btn-secondary" href="/services/project-management">
            Project management
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Fit" title="Built for commercial pressure">
        <div className="row">
          <div className="col-md-6">
            <div className="philgen-convert__card">
              <h3>Fit-outs & refurb</h3>
              <p>Coordinate trades, approvals, and landlord requirements without losing the opening date.</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="philgen-convert__card">
              <h3>Reporting</h3>
              <p>Executive-friendly progress summaries and early risk flags — not radio silence.</p>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Delivery" title="Typical engagement path">
        <ul className="philgen-convert__list" style={{ maxWidth: 640, margin: "0 auto 24px" }}>
          <li>Scope workshop and programme outline</li>
          <li>Contractor alignment and site rules</li>
          <li>Weekly progress and budget checks</li>
          <li>Snag and handover for opening day</li>
        </ul>
        <div className="row">
          <div className="col-md-6">
            <div className="philgen-convert__card">
              <span className="philgen-convert__path">/services/project-management</span>
              <h3>Project management</h3>
              <Link href="/services/project-management">Open →</Link>
            </div>
          </div>
          <div className="col-md-6">
            <div className="philgen-convert__card">
              <span className="philgen-convert__path">/specialties/commercial-fit-out</span>
              <h3>Commercial fit-out specialty</h3>
              <Link href="/specialties/commercial-fit-out">Open →</Link>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Proof" title="See similar work">
        <p className="philgen-convert__lead text-center">
          Browse portfolio types, then tell us your opening date and constraints.
        </p>
        <div className="philgen-convert__cta-row">
          <Link className="btn" href="/portfolio">
            See project types
          </Link>
          <Link className="btn philgen-btn-secondary" href="/testimonials">
            Testimonials
          </Link>
        </div>
      </ConvertSection>

      <ConvertCloseCta
        title="Plan your fit-out with Philgen"
        body="Share location, landlord constraints, and target open date."
        primaryHref="/contact?intent=quote"
        primaryLabel="Discuss programme"
      />
    </>
  );
}
