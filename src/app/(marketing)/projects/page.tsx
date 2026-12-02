import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { ProjectPortfolioGrid } from "@/components/marketing/project-portfolio-grid";
import { ProjectsCtaBand } from "@/components/marketing/projects-cta-band";
import { ProjectsHubCards } from "@/components/marketing/projects-hub-cards";
import { getPortfolioProjects, projectsOverviewStats } from "@/lib/projects";
import { siteConfig } from "@/lib/site";

export function generateMetadata(): Metadata {
  return {
    title: "Projects",
    description:
      "Philgen construction projects in Nairobi — supervision, PM, and build packages with transparent reporting and quality assurance.",
  };
}

export default async function ProjectsOverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const list = await getPortfolioProjects(type);

  return (
    <>
      <PageHeader title="Our Projects" crumb="Projects" />
      <AboveFoldCta
        title="Built in Nairobi. Documented every week."
        body={`${siteConfig.stats.completedProjects}+ completed engagements and ${siteConfig.stats.activeProjects} active sites — see how we supervise, manage, and hand over.`}
        primaryHref="/contact"
        primaryLabel="Discuss your project"
        secondaryHref="/estimator"
        secondaryLabel="Get a cost range"
      />

      <div className="feature wow fadeInUp" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="row text-center">
            {projectsOverviewStats().map((stat) => (
              <div className="col-md-4 mb-4" key={stat.label}>
                <span
                  className="d-block"
                  style={{ fontSize: 36, fontWeight: 700, color: "#fdbe33" }}
                >
                  {stat.value}
                </span>
                <span style={{ color: "#030f27" }}>{stat.label}</span>
              </div>
            ))}
          </div>
          <p className="text-center mb-0">
            <Link href="/projects/case-studies">Read case studies</Link>
            {" · "}
            <Link href="/projects/site-reports">See how site reports work</Link>
          </p>
        </div>
      </div>

      <ProjectsHubCards />
      <ProjectPortfolioGrid list={list} type={type} />
      <ProjectsCtaBand />
    </>
  );
}