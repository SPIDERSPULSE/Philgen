import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";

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

      <ConvertSection
        id="promise"
        eyebrow="Resources"
        title="Plan smarter before you build"
      >
        <p className="philgen-convert__lead text-center">
          Practical guides from Philgen — honest tools, not lead-gen fluff.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/toolkit">
            Free toolkit
          </Link>
          <Link className="btn philgen-btn-secondary" href="/estimator">
            Estimate cost
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Explore" title="Resource hubs">
        <div className="row">
          {hubs.map((h) => (
            <div className="col-md-4 mb-4" key={h.href}>
              <div className="philgen-convert__card h-100">
                <h3>
                  <Link href={h.href}>{h.title}</Link>
                </h3>
                <p className="mb-0">{h.body}</p>
              </div>
            </div>
          ))}
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Services" title="Turn plans into delivery">
        <div className="row text-center">
          <div className="col-md-4 mb-3">
            <Link href="/services/consultation">Consultation</Link>
          </div>
          <div className="col-md-4 mb-3">
            <Link href="/services/supervision">Supervision</Link>
          </div>
          <div className="col-md-4 mb-3">
            <Link href="/services/project-management">Project management</Link>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Proof" title="Why these resources exist">
        <p className="text-center mb-0">
          <Link href="/why-philgen">Why Philgen</Link> ·{" "}
          <Link href="/testimonials">Client stories</Link> ·{" "}
          <Link href="/projects/case-studies">Case studies</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Need something specific?"
        body="Tell us what you're planning — we'll point you to the right hub or service."
      />
    </>
  );
}