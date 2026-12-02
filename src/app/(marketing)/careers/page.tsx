import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers and subcontractor opportunities with Philgen.",
};

export default function CareersPage() {
  return (
    <>
      <PageHeader title="Careers" crumb="Careers" />
      <AboveFoldCta
        title="Build with a team that values reliability"
        body="We hire and partner with people who communicate clearly and respect site safety."
        primaryHref={`mailto:${siteConfig.email}?subject=Careers%20at%20Philgen`}
        primaryLabel="Email your CV"
      />
      <div className="about">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="about-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/team-1.jpg" alt="Philgen team on site" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="section-header text-left">
                <p>People first</p>
                <h2>How we hire</h2>
              </div>
              <p>{siteConfig.mission}</p>
              <p>We look for integrity, safety awareness, and practical problem-solving.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="service">
        <div className="container">
          <div className="section-header text-center">
            <p>Open roles</p>
            <h2>Current opportunities</h2>
          </div>
          <div className="philgen-empty-state">
            <h3>No open roles posted</h3>
            <p>
              We don&apos;t list openings we can&apos;t fill yet. Send your CV and
              trade — we&apos;ll reach out when a fit appears.
            </p>
            <Link className="btn" href={`mailto:${siteConfig.email}`}>
              Introduce yourself
            </Link>
          </div>
        </div>
      </div>
      <div className="about" style={{ paddingBottom: 45 }}>
        <div className="container">
          <div className="row">
            <div className="col-md-6 mb-4">
              <h3 style={{ color: "#030f27" }}>Subcontractors</h3>
              <p>
                Licensed trades with references and safety records can join our
                approved vendor list.
              </p>
            </div>
            <div className="col-md-6 mb-4">
              <h3 style={{ color: "#030f27" }}>Graduates & interns</h3>
              <p>
                Structured site exposure when capacity allows — email with your
                institution and availability.
              </p>
            </div>
          </div>
          <div className="section-header text-center">
            <p>Culture</p>
            <h2>What we expect</h2>
          </div>
          <div className="row">
            {siteConfig.values.map((v) => (
              <div className="col-md-4 mb-3" key={v.title}>
                <h4 style={{ color: "#030f27" }}>{v.title}</h4>
                <p className="mb-0">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}