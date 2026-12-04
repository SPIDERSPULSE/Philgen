import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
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

      <ConvertSection
        id="promise"
        eyebrow="On site now"
        title={`${siteConfig.stats.activeProjects} active programmes right now`}
      >
        <p className="philgen-convert__lead text-center">
          We cap concurrent PM and supervision slots so every client gets weekly
          reports, snag tracking, and a named project lead.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Request a site visit
          </Link>
          <Link className="btn philgen-btn-secondary" href="/projects/site-reports">
            How reporting works
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Programmes" title="In delivery now">
        <div className="row">
          {currentProjectsHighlight.map((item) => (
            <div className="col-lg-6 mb-4" key={item.slug}>
              <div
                className="row g-0 h-100 philgen-convert__card p-0 overflow-hidden"
                style={{ borderLeft: "4px solid #fdbe33" }}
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
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Portfolio" title="All active portfolio entries">
        <div className="portfolio">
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
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Reporting" title="Transparency on every site">
        <p className="text-center mb-0">
          <Link href="/projects/site-reports">Weekly site reports</Link> ·{" "}
          <Link href="/projects/quality-assurance">Quality assurance</Link> ·{" "}
          <Link href="/services/supervision">Supervision service</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        body="We open new supervision slots monthly. Tell us your site location and timeline — we will confirm availability."
      />
    </>
  );
}