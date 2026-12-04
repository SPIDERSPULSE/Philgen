import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { ProjectPortfolioGrid } from "@/components/marketing/project-portfolio-grid";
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

      <ConvertSection
        id="promise"
        eyebrow="Projects"
        title="Built in Nairobi. Documented every week."
      >
        <p className="philgen-convert__lead text-center">
          {siteConfig.stats.completedProjects}+ completed engagements and{" "}
          {siteConfig.stats.activeProjects} active sites — see how we supervise,
          manage, and hand over.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Discuss your project
          </Link>
          <Link className="btn philgen-btn-secondary" href="/estimator">
            Get a cost range
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="At a glance" title="Programme overview">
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
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Explore" title="How we deliver on site">
        <ProjectsHubCards />
        <ProjectPortfolioGrid list={list} type={type} />
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Proof" title="Go deeper">
        <p className="text-center mb-0">
          <Link href="/projects/case-studies">Read case studies</Link>
          {" · "}
          <Link href="/projects/site-reports">See how site reports work</Link>
          {" · "}
          <Link href="/projects/quality-assurance">Quality assurance</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Ready to see this level of care on your site?"
        body="Book a consultation or run a quick cost estimate — we respond within 24 hours across Nairobi and environs."
      />
    </>
  );
}