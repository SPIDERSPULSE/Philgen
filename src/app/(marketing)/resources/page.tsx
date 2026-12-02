import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";

export const metadata: Metadata = {
  title: "Resources",
  description: "Guides, checklists, blog, and tools for construction clients.",
};

const hubs = [
  { href: "/blog", title: "Blog", body: "Insights when we publish — no filler posts." },
  { href: "/toolkit", title: "Toolkit", body: "Free checklists and templates (email gated)." },
  { href: "/estimator", title: "Cost estimator", body: "Ballpark KES range by project type and size." },
  { href: "/faq", title: "FAQ", body: "Answers on scope, timelines, and budgets." },
  { href: "/process", title: "Our process", body: "How we consult, plan, and hand over." },
  { href: "/guarantee", title: "Guarantee", body: "What we commit to — and what we don't." },
] as const;

export default function ResourcesPage() {
  return (
    <>
      <PageHeader title="Resources" crumb="Resources" />
      <AboveFoldCta
        title="Plan smarter before you build"
        body="Practical guides from Philgen — honest tools, not lead-gen fluff."
        primaryHref="/toolkit"
        primaryLabel="Free toolkit"
        secondaryHref="/estimator"
        secondaryLabel="Estimate cost"
      />
      <div className="service">
        <div className="container">
          <div className="section-header text-center">
            <p>Explore</p>
            <h2>Resource hubs</h2>
          </div>
          <div className="row">
            {hubs.map((h) => (
              <div className="col-md-4 mb-4" key={h.href}>
                <div
                  className="p-4 h-100"
                  style={{ background: "#fff", borderTop: "3px solid #fdbe33" }}
                >
                  <h3 style={{ fontSize: 20, color: "#030f27" }}>
                    <Link href={h.href}>{h.title}</Link>
                  </h3>
                  <p className="mb-0">{h.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="about" style={{ paddingBottom: 45 }}>
        <div className="container text-center">
          <p>Need something specific?</p>
          <Link className="btn" href="/contact">
            Ask our team
          </Link>
        </div>
      </div>
    </>
  );
}