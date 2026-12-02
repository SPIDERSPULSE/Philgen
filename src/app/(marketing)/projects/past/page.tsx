import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { ProjectsCtaBand } from "@/components/marketing/projects-cta-band";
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
      <AboveFoldCta
        title={`${siteConfig.stats.completedProjects} completed engagements and counting`}
        body="From feasibility-only consultations to full supervision and fit-out PM — each project ends with documented handover and client sign-off where applicable."
        primaryHref="/estimator"
        primaryLabel="Plan your budget"
        secondaryHref="/projects/case-studies"
        secondaryLabel="Read case studies"
      />

      <div className="portfolio">
        <div className="container">
          <div className="section-header text-center">
            <p>Archive</p>
            <h2>Completed portfolio work</h2>
          </div>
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
          <p className="text-center mt-4">
            <Link href="/projects">Back to projects overview</Link>
          </p>
        </div>
      </div>

      <ProjectsCtaBand headline="Your project could be our next success story." />
    </>
  );
}