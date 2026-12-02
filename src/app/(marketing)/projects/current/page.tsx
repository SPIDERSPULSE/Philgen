import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { ProjectsCtaBand } from "@/components/marketing/projects-cta-band";
import {
  currentProjectsHighlight,
  getPortfolioProjects,
  portfolioFallback,
} from "@/lib/projects";
import { siteConfig } from "@/lib/site";

export function generateMetadata(): Metadata {
  return {
    title: "Current Projects",
    description:
      "Active Philgen construction and supervision sites across Nairobi and Juja — live programmes with weekly owner reporting.",
  };
}

export default async function CurrentProjectsPage() {
  const fromDb = await getPortfolioProjects();
  const current =
    fromDb.filter((p) => p.status === "current").length > 0
      ? fromDb.filter((p) => p.status === "current")
      : portfolioFallback.filter((p) => p.status === "current");

  return (
    <>
      <PageHeader title="Current Projects" crumb="Projects" />
      <AboveFoldCta
        title={`${siteConfig.stats.activeProjects} active programmes right now`}
        body="We cap concurrent PM and supervision slots so every client gets weekly reports, snag tracking, and a named project lead."
        primaryHref="/contact"
        primaryLabel="Request a site visit"
        secondaryHref="/projects/site-reports"
        secondaryLabel="How reporting works"
      />

      <div className="portfolio">
        <div className="container">
          <div className="section-header text-center">
            <p>On site now</p>
            <h2>Programmes in delivery</h2>
          </div>
          <div className="row">
            {currentProjectsHighlight.map((item) => (
              <div className="col-lg-6 mb-4" key={item.slug}>
                <div
                  className="row g-0 h-100"
                  style={{ background: "#fff", borderLeft: "4px solid #fdbe33" }}
                >
                  <div className="col-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: 180 }}
                    />
                  </div>
                  <div className="col-7 p-4">
                    <h3 style={{ fontSize: 20 }}>{item.title}</h3>
                    <p className="mb-1">
                      <strong>Area:</strong> {item.area}
                    </p>
                    <p className="mb-3">
                      <strong>Phase:</strong> {item.phase}
                    </p>
                    <Link href={`/portfolio/${item.slug}`}>View detail</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="section-header text-center mt-4">
            <p>Portfolio</p>
            <h2>All active portfolio entries</h2>
          </div>
          <div className="row portfolio-container">
            {current.map((project) => (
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
        </div>
      </div>

      <ProjectsCtaBand body="We open new supervision slots monthly. Tell us your site location and timeline — we will confirm availability." />
    </>
  );
}