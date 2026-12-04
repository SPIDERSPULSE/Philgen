import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { getPortfolioProjects, portfolioFallback } from "@/lib/projects";
import { siteConfig } from "@/lib/site";

export function generateMetadata(): Metadata {
  return {
    title: "Past Projects",
    description:
      "Completed Philgen construction, supervision, and consultation projects — Nairobi, Kiambu, Juja, and Greater Nairobi.",
  };
}

export default async function PastProjectsPage() {
  const fromDb = await getPortfolioProjects();
  const past =
    fromDb.filter((p) => p.status !== "current" && p.status !== "future").length > 0
      ? fromDb.filter((p) => p.status !== "current" && p.status !== "future")
      : portfolioFallback.filter((p) => p.status === "past" || !p.status);

  return (
    <>
      <PageHeader title="Past Projects" crumb="Projects" />

      <ConvertSection
        id="promise"
        eyebrow="Archive"
        title={`${siteConfig.stats.completedProjects} completed engagements and counting`}
      >
        <p className="philgen-convert__lead text-center">
          From feasibility-only consultations to full supervision and fit-out PM
          — each project ends with documented handover and client sign-off where
          applicable.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/estimator">
            Plan your budget
          </Link>
          <Link className="btn philgen-btn-secondary" href="/projects/case-studies">
            Read case studies
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Outcomes" title="What completed work looks like">
        <p className="text-center mb-0">
          Documented handover, snag closure, and practical completion sign-off
          where clients requested it.
        </p>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Portfolio" title="Completed portfolio work">
        <div className="portfolio">
          <div className="row portfolio-container">
            {past.map((project) => (
              <div className="col-lg-4 col-md-6" key={project.id}>
                <div className="portfolio-item">
                  <div className="portfolio-warp">
                    <div className="portfolio-img">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={project.image} alt={project.title} />
                      <div className="portfolio-overlay">
                        <p>{project.scope}</p>
                      </div>
                    </div>
                    <div className="portfolio-text">
                      <h3>{project.title}</h3>
                      <Link className="btn" href={`/portfolio/${project.slug}`}>
                        +
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center mt-4 mb-0">
            <Link href="/projects">Back to projects overview</Link>
          </p>
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Proof" title="Learn from past work">
        <p className="text-center mb-0">
          <Link href="/projects/quality-assurance">QA checkpoints</Link> ·{" "}
          <Link href="/guarantee">Guarantee</Link> ·{" "}
          <Link href="/process">Process</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Your project could be our next success story."
        body="Tell us location, scope, and timing — we reply with clear next steps."
      />
    </>
  );
}