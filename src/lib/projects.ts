import { createPublicClient } from "@/lib/supabase/public";
import { siteConfig } from "@/lib/site";

export type PortfolioProject = {
  id: string;
  slug: string;
  title: string;
  client_name: string;
  scope: string;
  project_type: string;
  image: string;
  status?: "current" | "past" | "future";
};

export const portfolioFallback: PortfolioProject[] = [
  {
    id: "1",
    slug: "nairobi-home-extension-supervision",
    title: "Residential site supervision",
    client_name: "Confidential",
    scope: "Weekly quality and progress oversight for a home extension.",
    project_type: "supervision",
    image: "/img/portfolio-1.jpg",
    status: "past",
  },
  {
    id: "2",
    slug: "feasibility-consultation-kiambu",
    title: "Feasibility consultation",
    client_name: "Confidential",
    scope: "Cost estimation and sequencing before contractor selection.",
    project_type: "consultation",
    image: "/img/portfolio-2.jpg",
    status: "past",
  },
  {
    id: "3",
    slug: "commercial-fitout-pm",
    title: "Commercial fit-out PM",
    client_name: "Confidential",
    scope: "End-to-end coordination for a small commercial fit-out.",
    project_type: "project-management",
    image: "/img/portfolio-3.jpg",
    status: "current",
  },
  {
    id: "4",
    slug: "sample-4",
    title: "Interior finishing",
    client_name: "Confidential",
    scope: "Premium interior finishing package.",
    project_type: "general",
    image: "/img/portfolio-4.jpg",
    status: "past",
  },
  {
    id: "5",
    slug: "juja-drainage-pavement",
    title: "Civil works",
    client_name: "Confidential",
    scope: "Drainage and pavement works.",
    project_type: "general",
    image: "/img/portfolio-5.jpg",
    status: "current",
  },
  {
    id: "6",
    slug: "sample-6",
    title: "Structural upgrade",
    client_name: "Confidential",
    scope: "Structural assessment and upgrade support.",
    project_type: "consultation",
    image: "/img/portfolio-6.jpg",
    status: "future",
  },
];

export const portfolioTypeFilters = [
  { label: "All", value: "" },
  { label: "Consultation", value: "consultation" },
  { label: "Supervision", value: "supervision" },
  { label: "Project Management", value: "project-management" },
] as const;

export const projectsHubLinks = [
  {
    href: "/projects/case-studies",
    label: "Case Studies",
    desc: "Outcome-focused stories with scope, role, and results.",
    image: "/img/portfolio-2.jpg",
  },
  {
    href: "/projects/current",
    label: "Current Projects",
    desc: "Active sites we are supervising or managing today.",
    image: "/img/portfolio-3.jpg",
  },
  {
    href: "/projects/past",
    label: "Past Projects",
    desc: "Completed work across Nairobi, Kiambu, and Juja.",
    image: "/img/portfolio-4.jpg",
  },
  {
    href: "/projects/future",
    label: "Future Pipeline",
    desc: "Upcoming engagements and reserved programme slots.",
    image: "/img/pg/development.jpg",
  },
  {
    href: "/projects/site-reports",
    label: "Site Reports",
    desc: "Weekly photo reports and owner-friendly transparency.",
    image: "/img/pg/supervision.jpg",
  },
  {
    href: "/projects/quality-assurance",
    label: "Quality Assurance",
    desc: "Checkpoints, snagging, and handover you can trust.",
    image: "/img/about.jpg",
  },
] as const;

export const caseStudies = [
  {
    slug: "nairobi-home-extension-supervision",
    title: "Nairobi home extension — supervised delivery",
    location: "Nairobi",
    image: "/img/portfolio-1.jpg",
    challenge:
      "Owner overseas; needed eyes on site to catch workmanship issues before they were covered up.",
    approach:
      "Weekly site visits, photo reports, and contractor coordination with a clear snag list.",
    outcome:
      "Extension completed on revised timeline with defects addressed before handover.",
    metrics: ["12 weekly reports", "94% snag closure before handover"],
  },
  {
    slug: "feasibility-consultation-kiambu",
    title: "Kiambu feasibility — budget clarity before build",
    location: "Kiambu",
    image: "/img/portfolio-2.jpg",
    challenge:
      "Family needed a realistic cost range and build sequence before committing to a main contractor.",
    approach:
      "Site walk, scope workshop, BOQ-style estimate bands, and phased programme options.",
    outcome:
      "Client selected a contractor with confidence and avoided a rushed foundation stage.",
    metrics: ["3 programme options", "Written brief delivered in 5 days"],
  },
  {
    slug: "commercial-fitout-pm",
    title: "Commercial fit-out — single point of accountability",
    location: "Nairobi CBD",
    image: "/img/portfolio-3.jpg",
    challenge:
      "Multiple trades on a tight opening date; budget drift risk on finishes and MEP.",
    approach:
      "End-to-end PM: schedule lock, trade sequencing, weekly cost snapshot, client sign-offs.",
    outcome:
      "Fit-out opened on target week with documented QA sign-off at practical completion.",
    metrics: ["6 trades coordinated", "Budget tracking every Friday"],
  },
  {
    slug: "juja-drainage-pavement",
    title: "Compound drainage & pavement — civil package",
    location: "Juja",
    image: "/img/portfolio-5.jpg",
    challenge:
      "Standing water after rains; failed pavement edges and no clear drainage run.",
    approach:
      "Survey fall lines, re-grade, install drainage runs, and rebuild pavement with proper base.",
    outcome:
      "Site sheds water correctly; owner maintenance plan handed over with as-built notes.",
    metrics: ["Zeroponding post-storm", "12-month workmanship cover"],
  },
] as const;

export const currentProjectsHighlight = [
  {
    title: "Commercial fit-out PM",
    area: "Nairobi",
    phase: "Finishing & MEP coordination",
    image: "/img/portfolio-3.jpg",
    slug: "commercial-fitout-pm",
  },
  {
    title: "Civil works — drainage & pavement",
    area: "Juja",
    phase: "Drainage runs & base prep",
    image: "/img/portfolio-5.jpg",
    slug: "juja-drainage-pavement",
  },
] as const;

export const futurePipeline = [
  {
    title: "Residential extension — design-to-build",
    area: "Karen",
    eta: "Q1 programme slot",
    image: "/img/pg/extension-after.jpg",
    note: "Feasibility complete; awaiting NCA submission window.",
  },
  {
    title: "Estate maintenance retainer",
    area: "Kiambu",
    eta: "Rolling start",
    image: "/img/pg/maintenance.jpg",
    note: "Planned reactive + preventive visits across 4 units.",
  },
  {
    title: "Interior finishing package",
    area: "Westlands",
    eta: "Design sign-off pending",
    image: "/img/portfolio-4.jpg",
    note: "Spec selection in progress; BOQ locked after client workshop.",
  },
] as const;

export const siteReportFeatures = [
  {
    title: "Geotagged progress photos",
    body: "Every report includes dated, labelled photos — foundations, structural, finishes — so you see what happened even when you are off site.",
  },
  {
    title: "Plain-language summary",
    body: "No jargon-only updates. We explain what was done, what is next, and what needs your decision by when.",
  },
  {
    title: "Risk & delay flags",
    body: "Weather, material lead times, and contractor issues are flagged early with options, not surprises at month-end.",
  },
  {
    title: "Owner portal access",
    body: "Clients on supervision and PM packages get report history in the portal — download, share with family, or auditors.",
  },
] as const;

export const qaCheckpoints = [
  {
    step: "Setting out & foundations",
    checks: [
      "Survey benchmarks and column positions verified",
      "Concrete cover and reinforcement per drawing",
      "Drainage falls before slab pour",
    ],
  },
  {
    step: "Structural & envelope",
    checks: [
      "Block work alignment and bond pattern",
      "Roofing fixings and waterproofing details",
      "Window and door openings before plaster",
    ],
  },
  {
    step: "MEP rough-in",
    checks: [
      "Electrical conduit routes before plaster",
      "Plumbing pressure tests documented",
      "Ventilation and fire-safety coordination",
    ],
  },
  {
    step: "Finishes & snagging",
    checks: [
      "Wet-area waterproofing sign-off",
      "Paint and tile tolerances against spec",
      "Snag list with owner walk-through before keys",
    ],
  },
] as const;

export async function getPortfolioProjects(type?: string): Promise<PortfolioProject[]> {
  const supabase = createPublicClient();
  let query = supabase
    .from("philgen_projects")
    .select("*")
    .eq("is_portfolio", true)
    .eq("is_published", true)
    .order("created_at", { ascending: false });
  if (type) query = query.eq("project_type", type);
  const { data: projects } = await query;

  if (projects && projects.length > 0) {
    return projects.map((p, i) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      client_name: p.client_name ?? "Confidential",
      scope: p.scope ?? "",
      project_type: p.project_type ?? "general",
      image: `/img/portfolio-${(i % 6) + 1}.jpg`,
      status: (p as { status?: string }).status as PortfolioProject["status"],
    }));
  }

  return portfolioFallback.filter((p) => !type || p.project_type === type);
}

export function projectsOverviewStats() {
  return [
    {
      label: siteConfig.stats.completedProjectsLabel,
      value: siteConfig.stats.completedProjects,
    },
    {
      label: siteConfig.stats.activeProjectsLabel,
      value: siteConfig.stats.activeProjects,
    },
    {
      label: "Counties served",
      value: "3+",
    },
  ] as const;
}