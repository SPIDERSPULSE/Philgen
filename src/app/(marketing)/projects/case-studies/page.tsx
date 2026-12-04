import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { caseStudies } from "@/lib/projects";

export function generateMetadata(): Metadata {
  return {
    title: "Case Studies",
    description:
      "Philgen project case studies — supervision, consultation, and PM outcomes across Nairobi, Kiambu, and Juja.",
  };
}

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader title="Case Studies" crumb="Projects" />

      <ConvertSection
        id="promise"
        eyebrow="Case studies"
        title="Real scope. Real constraints. Documented outcomes."
      >
        <p className="philgen-convert__lead text-center">
          Four representative engagements showing how we protect budget, quality,
          and timeline for owners who cannot be on site every day.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Start your project
          </Link>
          <Link className="btn philgen-btn-secondary" href="/estimator">
            Estimate costs
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Audience" title="Who these represent">
        <p className="text-center mb-0">
          Remote homeowners, businesses, and developers — supervision, consultation,
          and PM across Greater Nairobi.
        </p>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Stories" title="Representative engagements">
        <div className="blog">
          {caseStudies.map((study) => (
            <article className="blog-item mb-5" key={study.slug}>
              <div className="row align-items-center">
                <div className="col-md-5 mb-4 mb-md-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-100"
                    style={{ objectFit: "cover", maxHeight: 320 }}
                  />
                </div>
                <div className="col-md-7">
                  <p className="mb-1" style={{ color: "#fdbe33", fontWeight: 600 }}>
                    {study.location}
                  </p>
                  <h3 style={{ color: "#030f27" }}>{study.title}</h3>
                  <p>
                    <strong>Challenge:</strong> {study.challenge}
                  </p>
                  <p>
                    <strong>Approach:</strong> {study.approach}
                  </p>
                  <p>
                    <strong>Outcome:</strong> {study.outcome}
                  </p>
                  <ul className="philgen-convert__list mb-3">
                    {study.metrics.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                  <Link className="btn" href={`/portfolio/${study.slug}`}>
                    Full project detail
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="More" title="See how we report">
        <p className="text-center mb-0">
          <Link href="/projects/site-reports">Weekly site reports</Link> ·{" "}
          <Link href="/projects/quality-assurance">Quality assurance</Link> ·{" "}
          <Link href="/testimonials">Client stories</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Want the same transparency on your build?"
        body="Book a consultation or run a quick cost estimate — we respond within 24 hours across Nairobi and environs."
      />
    </>
  );
}