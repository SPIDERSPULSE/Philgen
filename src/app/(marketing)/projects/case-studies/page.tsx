import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { ProjectsCtaBand } from "@/components/marketing/projects-cta-band";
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
      <AboveFoldCta
        title="Real scope. Real constraints. Documented outcomes."
        body="Four representative engagements showing how we protect budget, quality, and timeline for owners who cannot be on site every day."
        primaryHref="/contact"
        primaryLabel="Start your project"
        secondaryHref="/estimator"
        secondaryLabel="Estimate costs"
      />

      <div className="blog">
        <div className="container">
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
                  <ul className="mb-3">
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
      </div>

      <ProjectsCtaBand headline="Want the same transparency on your build?" />
    </>
  );
}