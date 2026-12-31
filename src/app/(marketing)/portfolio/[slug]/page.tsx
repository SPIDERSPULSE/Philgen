import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/marketing/page-header";
import { pageMeta } from "@/lib/seo";
import { seoPages } from "@/lib/seo-pages";
import { portfolioFallback } from "@/lib/projects";
import { createPublicClient } from "@/lib/supabase/public";

type Props = { params: Promise<{ slug: string }> };

const samples: Record<
  string,
  {
    title: string;
    client_name: string;
    scope: string;
    role: string;
    outcome: string;
    project_type: string;
  }
> = {
  "nairobi-home-extension-supervision": {
    title: "Nairobi home extension supervision",
    client_name: "Confidential",
    scope: "Weekly quality and progress oversight for a residential extension.",
    role: "Site supervisor",
    outcome: "Defects flagged early; weekly client reports delivered.",
    project_type: "supervision",
  },
  "feasibility-consultation-kiambu": {
    title: "Kiambu feasibility consultation",
    client_name: "Confidential",
    scope: "Feasibility, sequencing, and cost-range advice.",
    role: "Consultant",
    outcome: "Clear budget envelope and build sequence agreed.",
    project_type: "consultation",
  },
  "commercial-fitout-pm": {
    title: "Commercial fit-out project management",
    client_name: "Confidential",
    scope: "Full coordination of trades, schedule, and budget.",
    role: "Project manager",
    outcome: "Handover completed to agreed standard.",
    project_type: "project-management",
  },
  "juja-drainage-pavement": {
    title: "Juja compound drainage and pavement",
    client_name: "Confidential",
    scope: "Survey fall lines, re-grade, install drainage runs, and rebuild pavement with proper base.",
    role: "Civil works contractor",
    outcome: "Site sheds water correctly; owner maintenance plan handed over with as-built notes.",
    project_type: "civil works",
  },
};

/** Project pages are built on first visit, then cached. */
export function generateStaticParams() {
  return Object.keys(samples).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const path = `/portfolio/${slug}`;
  if (seoPages[path]) return pageMeta(path);
  const { data } = await createPublicClient()
    .from("philgen_projects")
    .select("title, scope")
    .eq("slug", slug)
    .maybeSingle();
  return pageMeta(path, {
    title: data?.title ?? "Project",
    description: data?.scope ?? undefined,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const { data } = await createPublicClient()
    .from("philgen_projects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  const project = data ?? samples[slug];
  if (!project) notFound();
  const image = portfolioFallback.find((p) => p.slug === slug)?.image ?? "/img/single.jpg";

  return (
    <>
      <PageHeader title={project.title} crumb="Project" />
      <div className="single print-friendly">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="single-content print-friendly">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt={project.title} />
                <p>
                  <strong>Client:</strong> {project.client_name}
                </p>
                <p>
                  <strong>Type:</strong> {project.project_type}
                </p>
                <h3>Scope</h3>
                <p>{project.scope}</p>
                <h3>Our Role</h3>
                <p>{project.role}</p>
                <h3>Outcome</h3>
                <p>{project.outcome}</p>
                <Link className="btn" href="/contact">
                  Discuss a similar project
                </Link>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="sidebar">
                <div className="sidebar-widget">
                  <h2 className="widget-title">More Projects</h2>
                  <Link href="/projects">Back to projects</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
