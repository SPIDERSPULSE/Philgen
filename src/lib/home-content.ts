/** Homepage feature content adopted from Framer construction templates. */

export const homeAvailability = {
  status: "Available for new site visits",
  reply: "Typical reply within 24 hours",
  ctaLabel: "Book a site visit",
  ctaHref: "/contact?intent=site-visit",
} as const;

export const homeAudiencePaths = [
  {
    href: "/for-homeowners",
    label: "For homeowners",
    title: "Build or renovate with clear updates",
    body: "Fixed-scope quotes, weekly photos, and one engineer contact for your home project.",
    icon: "fa-home",
    image: "/img/pg/hero-home.jpg",
  },
  {
    href: "/for-businesses",
    label: "For businesses",
    title: "Fit-outs and commercial works that stay open",
    body: "Coordinated trades, schedules, and reporting so your operations keep moving.",
    icon: "fa-store",
    image: "/img/pg/fitout-after.jpg",
  },
  {
    href: "/for-developers",
    label: "For developers & investors",
    title: "Programme discipline for multi-unit sites",
    body: "Pre-construction clarity, supervision depth, and handover documentation you can scale — including investor-ready reporting.",
    icon: "fa-city",
    image: "/img/pg/development.jpg",
  },
] as const;

export const homeBuildPillars = [
  {
    num: "01",
    title: "Residential builds & renovations",
    body: "Homes, extensions, and remodels planned in detail before the first wall goes up — then delivered by the same accountable team.",
    href: "/services/construction",
    tags: ["Homes", "Extensions", "Renovations"],
  },
  {
    num: "02",
    title: "Commercial & fit-out delivery",
    body: "Spaces shaped around how your business operates, welcomes customers, and grows — with weekly proof on progress.",
    href: "/for-businesses",
    tags: ["Fit-outs", "Offices", "Retail"],
  },
  {
    num: "03",
    title: "Supervision & project management",
    body: "One point of contact owns cost, quality, and safety — from permits and trades through snag-free handover.",
    href: "/services/project-management",
    tags: ["Supervision", "PM", "Reporting"],
  },
] as const;

export const homeEngagementExtras = [
  {
    title: "Consultation & estimating",
    body: "Feasibility, sequencing, and itemized quotes before you commit.",
    href: "/services/consultation",
  },
  {
    title: "Design-build alignment",
    body: "Design support and site reality stay under one roof so budget holds.",
    href: "/services",
  },
  {
    title: "Maintenance & drainage",
    body: "Aftercare, civil coordination, and systems that keep performing.",
    href: "/maintenance",
  },
] as const;

export const homeSelectedProjects = [
  {
    title: "Residential site supervision",
    type: "Supervision",
    location: "Nairobi",
    meta: "Home extension · Weekly oversight",
    duration: "14 weeks",
    image: "/img/portfolio-1.jpg",
    href: "/portfolio/nairobi-home-extension-supervision",
  },
  {
    title: "Feasibility consultation",
    type: "Consultation",
    location: "Kiambu",
    meta: "Cost & sequencing brief",
    duration: "2 weeks",
    image: "/img/portfolio-2.jpg",
    href: "/portfolio/feasibility-consultation-kiambu",
  },
  {
    title: "Commercial fit-out PM",
    type: "Project management",
    location: "Nairobi metro",
    meta: "End-to-end coordination",
    duration: "9 weeks",
    image: "/img/portfolio-3.jpg",
    href: "/portfolio/commercial-fitout-pm",
  },
] as const;

export const homeTransformations = [
  {
    title: "Home extension oversight",
    location: "Nairobi",
    during: "/img/pg/extension-during.jpg",
    after: "/img/pg/extension-after.jpg",
    note: "Weekly supervision through finishing — owners saw progress every week.",
  },
  {
    title: "Commercial coordination",
    location: "Greater Nairobi",
    during: "/img/pg/fitout-during.jpg",
    after: "/img/pg/fitout-after.jpg",
    note: "Trades sequenced under one PM so handover stayed on programme.",
  },
  {
    title: "Civil & site works",
    location: "Juja corridor",
    during: "/img/pg/drainage.jpg",
    after: "/img/pg/roads.jpg",
    note: "Drainage and pavement works delivered with clear site reporting.",
  },
] as const;

export const homeTrustMarquee = [
  "Homeowners",
  "Landlords",
  "SMEs",
  "Developers",
  "Property managers",
  "Nairobi",
  "Juja",
  "Kiambu",
  "Greater Nairobi",
] as const;

export const homeTeamStrength = [
  "Engineer-led delivery on every engagement",
  "Hands-on project involvement from founders",
  "Safety and quality checkpoints on site",
  "Specialist trades deployed to suit the scope",
  "Clear communication at every stage",
] as const;

export const homeCapacity = {
  eyebrow: "Capacity",
  title: "Booking new programmes for this season",
  body: "We take a limited number of active sites so reporting and quality stay sharp. Ask about the next available site-visit slot.",
  guaranteeHref: "/guarantee",
  guaranteeLabel: "Our guarantee",
} as const;
