import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";

export const metadata: Metadata = {
  title: "For Homeowners",
  description: "Construction oversight and renovation support for homeowners.",
};

export default function ForHomeownersPage() {
  return (
    <>
      <PageHeader title="For Homeowners" crumb="Homeowners" />

      <ConvertSection
        id="promise"
        eyebrow="Homeowners"
        title="Your home, your investment — protected"
      >
        <p className="philgen-convert__lead text-center">
          From extensions to full renovations, we keep contractors aligned and
          budgets visible — even when you cannot be on site every day.
        </p>
        <div className="philgen-convert__cta-row">
          <Link className="btn" href="/contact?intent=quote">
            Get a free quote
          </Link>
          <Link className="btn philgen-btn-secondary" href="/estimator">
            Estimate cost
          </Link>
          <Link className="btn philgen-btn-secondary" href="/contact?intent=site-visit">
            Book a site visit
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Fit" title="When homeowners call us">
        <div className="row">
          <div className="col-md-6">
            <div className="philgen-convert__card">
              <h3>Common projects</h3>
              <ul className="philgen-convert__list">
                <li>Extensions and renovations</li>
                <li>Supervision while you travel or work</li>
                <li>Snag support before handover</li>
                <li>Drainage and outdoor fixes</li>
              </ul>
            </div>
          </div>
          <div className="col-md-6">
            <div className="philgen-convert__card">
              <h3>How we help</h3>
              <ul className="philgen-convert__list">
                <li>Feasibility and cost clarity</li>
                <li>Contractor vetting and coordination</li>
                <li>Weekly site reports with photos</li>
                <li>Handover and snag checks</li>
              </ul>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Paths" title="Start with the right service">
        <div className="row">
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <span className="philgen-convert__path">/services/consultation</span>
              <h3>Consultation</h3>
              <p>Feasibility and costing before you break ground.</p>
              <Link href="/services/consultation">Open →</Link>
            </div>
          </div>
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <span className="philgen-convert__path">/services/supervision</span>
              <h3>Site supervision</h3>
              <p>Eyes on site when you cannot be there.</p>
              <Link href="/services/supervision">Open →</Link>
            </div>
          </div>
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <span className="philgen-convert__path">/services/construction</span>
              <h3>Build & renovate</h3>
              <p>Full-package delivery with clear accountability.</p>
              <Link href="/services/construction">Open →</Link>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Guides" title="Useful next reads">
        <div className="row text-center">
          <div className="col-md-4 mb-3">
            <Link href="/specialties/residential-renovation">Residential renovation</Link>
          </div>
          <div className="col-md-4 mb-3">
            <Link href="/specialties/remote-supervision">Remote supervision</Link>
          </div>
          <div className="col-md-4 mb-3">
            <Link href="/toolkit/planning-checklist">Planning checklist</Link>
          </div>
        </div>
        <p className="text-center mb-0">
          <Link href="/faq">Homeowner FAQ</Link> ·{" "}
          <Link href="/testimonials">Client stories</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Tell us about your home project"
        body="Share location, scope, and timing — we reply with a clear next step."
        primaryHref="/contact?intent=quote"
        primaryLabel="Get a free quote"
        secondaryHref="/contact?intent=site-visit"
        secondaryLabel="Book a site visit"
      />
    </>
  );
}
