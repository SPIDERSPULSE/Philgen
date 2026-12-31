/** Fallback content when Supabase is empty or unavailable — no invented metrics. */

export const locationSlugs = [
  "nairobi",
  "juja",
  "mombasa",
  "kisumu",
  "nakuru",
  "eldoret",
] as const;

export type LocationSlug = (typeof locationSlugs)[number];

export const fallbackLocations: {
  slug: LocationSlug;
  city: string;
  intro: string;
  nap_address: string;
}[] = [
  {
    slug: "nairobi",
    city: "Nairobi",
    intro:
      "Construction project management and site supervision across Nairobi.",
    nap_address: "Nairobi, Kenya",
  },
  {
    slug: "juja",
    city: "Juja",
    intro: "Home base for Philgen operations in Juja Town.",
    nap_address: "Juja Town, Nairobi, Kenya",
  },
  {
    slug: "mombasa",
    city: "Mombasa",
    intro: "Coastal project support and supervision.",
    nap_address: "Mombasa, Kenya",
  },
  {
    slug: "kisumu",
    city: "Kisumu",
    intro: "Western Kenya project coordination.",
    nap_address: "Kisumu, Kenya",
  },
  {
    slug: "nakuru",
    city: "Nakuru",
    intro: "Rift Valley project delivery support.",
    nap_address: "Nakuru, Kenya",
  },
  {
    slug: "eldoret",
    city: "Eldoret",
    intro: "North Rift construction oversight.",
    nap_address: "Eldoret, Kenya",
  },
];

export const fallbackSpecialties = [
  {
    slug: "residential-renovation",
    title: "Residential Renovation",
    description: "End-to-end renovation oversight.",
    who_for: "Homeowners",
    problem_solved: "Quality and cost control",
    whats_included: "Scope, supervision, snag closeout",
  },
  {
    slug: "commercial-fit-out",
    title: "Commercial Fit-Out",
    description: "Office and retail fit-out coordination.",
    who_for: "Businesses",
    problem_solved: "Timeline risk",
    whats_included: "Programme, trades, handover",
  },
  {
    slug: "remote-supervision",
    title: "Remote Property Supervision",
    description: "Eyes on site when you cannot be there.",
    who_for: "Diaspora / remote owners",
    problem_solved: "Blind spots on site",
    whats_included: "Weekly reports, photos, interventions",
  },
  {
    slug: "pre-purchase-assessment",
    title: "Pre-Purchase Construction Assessment",
    description: "Technical review before you buy.",
    who_for: "Buyers / investors",
    problem_solved: "Hidden defects",
    whats_included: "Site visit, written findings",
  },
] as const;

export const fallbackToolkit = [
  {
    slug: "planning-checklist",
    title: "Construction Project Planning Checklist",
    description: "10-point checklist before you break ground.",
    file_url: "",
  },
  {
    slug: "contractor-vetting",
    title: "Contractor Vetting Questionnaire",
    description: "Questions that expose weak contractors.",
    file_url: "",
  },
  {
    slug: "budget-template",
    title: "Budget Estimator Template",
    description: "Simple budget template for Kenyan builds.",
    file_url: "",
  },
  {
    slug: "site-safety-checklist",
    title: "Site Safety Checklist",
    description: "Daily safety walk basics.",
    file_url: "",
  },
] as const;

export const fallbackEstimatorRates = [
  { project_type: "residential", base_rate_per_sqft: 4500, label: "Residential build" },
  { project_type: "renovation", base_rate_per_sqft: 3200, label: "Renovation" },
  { project_type: "commercial", base_rate_per_sqft: 6000, label: "Commercial fit-out" },
  {
    project_type: "supervision",
    base_rate_per_sqft: 800,
    label: "Supervision-only (per sqft equiv.)",
  },
] as const;

export const marketingStaticRoutes = [
  "",
  "/about",
  "/team",
  "/contact",
  "/services",
  "/projects",
  "/projects/case-studies",
  "/projects/current",
  "/projects/past",
  "/projects/future",
  "/projects/site-reports",
  "/projects/quality-assurance",
  "/privacy",
  "/terms",
  "/faq",
  "/testimonials",
  "/careers",
  "/resources",
  "/estimator",
  "/cookies",
  "/accessibility",
  "/process",
  "/guarantee",
  "/specialties",
  "/toolkit",
  "/locations",
  "/for-homeowners",
  "/for-businesses",
  "/for-developers",
  "/why-philgen",
  "/blog",
  "/html-sitemap",
  "/construction-cost-kenya",
  "/build-in-kenya-from-abroad",
] as const;

export const processSteps = [
  {
    title: "Consult",
    body: "We clarify scope, constraints, and success criteria before anyone sets foot on site.",
  },
  {
    title: "Plan",
    body: "Feasibility, budget ranges, sequencing, and risk flags — documented and agreed.",
  },
  {
    title: "Mobilize",
    body: "Contractor alignment, safety basics, and communication rhythm are locked in.",
  },
  {
    title: "Build & supervise",
    body: "Quality checks, progress tracking, and transparent updates throughout delivery.",
  },
  {
    title: "Handover",
    body: "Snag lists, punch items, and practical completion with clear next steps.",
  },
] as const;