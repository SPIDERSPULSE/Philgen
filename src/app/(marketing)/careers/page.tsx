import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers and subcontractor opportunities with Philgen.",
};

export default function CareersPage() {
  return (
    <>
      <PageHeader title="Careers" crumb="Careers" />

      <ConvertSection
        id="promise"
        eyebrow="Careers"
        title="Build with a team that values reliability"
      >
        <p className="philgen-convert__lead text-center">
          We hire and partner with people who communicate clearly and respect
          site safety.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link
            className="btn"
            href={`mailto:${siteConfig.email}?subject=Careers%20at%20Philgen`}
          >
            Email your CV
          </Link>
          <Link className="btn philgen-btn-secondary" href="/about">
            About Philgen
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Fit" title="Who we're looking for">
        <div className="row">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <div className="philgen-convert__card">
              <h3>Employees & leads</h3>
              <p>{siteConfig.mission}</p>
              <p className="mb-0">
                We look for integrity, safety awareness, and practical
                problem-solving.
              </p>
            </div>
          </div>
          <div className="col-lg-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/team-1.jpg"
              alt="Philgen team on site"
              className="w-100"
              style={{ objectFit: "cover", maxHeight: 280 }}
            />
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Opportunities" title="How to join us">
        <div className="philgen-empty-state mb-4">
          <h3>No open roles posted</h3>
          <p>
            We don&apos;t list openings we can&apos;t fill yet. Send your CV and
            trade — we&apos;ll reach out when a fit appears.
          </p>
          <Link className="btn" href={`mailto:${siteConfig.email}`}>
            Introduce yourself
          </Link>
        </div>
        <div className="row">
          <div className="col-md-6 mb-4">
            <div className="philgen-convert__card">
              <h3>Subcontractors</h3>
              <p className="mb-0">
                Licensed trades with references and safety records can join our
                approved vendor list.
              </p>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="philgen-convert__card">
              <h3>Graduates & interns</h3>
              <p className="mb-0">
                Structured site exposure when capacity allows — email with your
                institution and availability.
              </p>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Culture" title="What we expect">
        <div className="row">
          {siteConfig.values.map((v) => (
            <div className="col-md-4 mb-3" key={v.title}>
              <div className="philgen-convert__card h-100">
                <h3>{v.title}</h3>
                <p className="mb-0">{v.body}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mb-0 mt-3">
          <Link href="/process">Our process</Link> ·{" "}
          <Link href="/team">Meet the team</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Interested in working with Philgen?"
        body="Send your CV or trade credentials — we reply when there is a genuine fit."
        primaryHref={`mailto:${siteConfig.email}?subject=Careers%20at%20Philgen`}
        primaryLabel="Email careers"
        secondaryHref="/contact"
        secondaryLabel="General enquiry"
      />
    </>
  );
}