import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { coreServices, siteConfig } from "@/lib/site";
import { servicePath } from "@/lib/service-urls";

export const metadata: Metadata = {
  title: "Why Philgen",
  description: "Why clients choose Philgen for construction oversight and PM.",
};

export default function WhyPhilgenPage() {
  return (
    <>
      <PageHeader title="Why Philgen" crumb="Why Philgen" />

      <ConvertSection
        id="promise"
        eyebrow="Difference"
        title="Accountability beats chaos"
      >
        <p className="philgen-convert__lead text-center">
          One team for consultation, supervision, and project management across
          Kenya — with clear URLs, guide pricing, and written next steps.
        </p>
        <div className="philgen-convert__cta-row">
          <Link className="btn" href="/contact">
            Start a conversation
          </Link>
          <Link className="btn philgen-btn-secondary" href="/services">
            Browse services
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Values" title={`Built on ${siteConfig.name} values`}>
        <div className="row">
          {siteConfig.values.map((v) => (
            <div className="col-md-4" key={v.title}>
              <div className="philgen-convert__card">
                <h3>{v.title}</h3>
                <p className="mb-0">{v.body}</p>
              </div>
            </div>
          ))}
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Core offerings" title="What we actually do">
        <div className="row">
          {coreServices.filter((s) => s.isCore).map((s) => (
            <div className="col-md-4" key={s.slug}>
              <div className="philgen-convert__card">
                <span className="philgen-convert__path">/services/{s.slug}</span>
                <h3>
                  <Link href={servicePath(s.slug)}>{s.title}</Link>
                </h3>
                <p className="mb-0">{s.short}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-3 mb-0">
          <Link href="/services">Full service directory with clear URLs →</Link>
        </p>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Proof" title="Mission in practice">
        <p className="philgen-convert__lead text-center">{siteConfig.mission}</p>
        <div className="philgen-convert__cta-row">
          <Link className="btn" href="/portfolio">
            View projects
          </Link>
          <Link className="btn philgen-btn-secondary" href="/testimonials">
            Testimonials
          </Link>
        </div>
      </ConvertSection>

      <ConvertCloseCta
        title="Choose accountability for your next site"
        body="Tell us the location and goal — we map the right service path."
      />
    </>
  );
}
