import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { coreServices, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Why Philgen",
  description: "Why clients choose Philgen for construction oversight and PM.",
};

export default function WhyPhilgenPage() {
  return (
    <>
      <PageHeader title="Why Philgen" crumb="Why Philgen" />
      <AboveFoldCta
        title="Accountability beats chaos"
        body="One team for consultation, supervision, and project management across Kenya."
        primaryHref="/contact"
        primaryLabel="Start a conversation"
      />
      <div className="about">
        <div className="container">
          <div className="section-header text-left">
            <p>Difference</p>
            <h2>Built on {siteConfig.name} values</h2>
          </div>
          <div className="row">
            {siteConfig.values.map((v) => (
              <div className="col-md-4 mb-4" key={v.title}>
                <h3 style={{ fontSize: 18, color: "#030f27" }}>{v.title}</h3>
                <p className="mb-0">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="service">
        <div className="container">
          <div className="section-header text-center">
            <p>Core offerings</p>
            <h2>What we actually do</h2>
          </div>
          <div className="row">
            {coreServices.map((s) => (
              <div className="col-md-4 mb-4" key={s.slug}>
                <div
                  className="p-4 h-100"
                  style={{ background: "#fff", borderTop: "3px solid #fdbe33" }}
                >
                  <h3 style={{ fontSize: 18 }}>
                    <Link href={`/services/${s.slug}`}>{s.title}</Link>
                  </h3>
                  <p className="mb-0">{s.short}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="about" style={{ paddingBottom: 45 }}>
        <div className="container text-center">
          <p>{siteConfig.mission}</p>
          <Link className="btn" href="/portfolio">
            View projects
          </Link>
        </div>
      </div>
    </>
  );
}