/**
 * One entry per public page: search title, description, and the photo used on
 * its share image. Run `npm run og` after changing titles or photos here.
 * Relative imports only, so scripts/generate-og.mjs can load this file directly.
 */
import { fallbackLocations, fallbackSpecialties, fallbackToolkit } from "./marketing-content";
import { coreServices, teamMembers } from "./site";

export type SeoPage = {
  /** Search title, without the "| Philgen" suffix. */
  title: string;
  description: string;
  /** Headline and small label on the share image. */
  headline: string;
  label: string;
  image: string;
};

const pages: Record<string, SeoPage> = {
  "/": {
    title: "Philgen Constructions | Construction Company in Nairobi, Kenya",
    description:
      "Engineer-led construction company in Nairobi. Building, renovation, site supervision and project management with itemised quotes and weekly photo reports.",
    headline: "Construction and engineering you can check every week",
    label: "Nairobi, Kenya",
    image: "/img/pg/hero-home.jpg",
  },
  "/about": {
    title: "About Our Engineer-Led Construction Team in Nairobi",
    description:
      "Two founding engineers run every Philgen project from first call to handover, backed by a network of specialist trades across Greater Nairobi.",
    headline: "Engineer-led, start to handover",
    label: "About Philgen",
    image: "/img/pg/about.jpg",
  },
  "/services": {
    title: "Construction Services and Prices in Nairobi",
    description:
      "Construction and engineering services in Nairobi with guide prices in KES, including project drawings from KSh 5,000, supervision, building, drainage and more.",
    headline: "Construction services with guide prices",
    label: "Services",
    image: "/img/pg/construction.jpg",
  },
  "/projects": {
    title: "Construction Projects in Nairobi, Kiambu and Juja",
    description:
      "See Philgen building, supervision and project management work around Nairobi, with scope, role and outcome for each project.",
    headline: "Built to spec, documented every week",
    label: "Our projects",
    image: "/img/pg/hero-commercial.jpg",
  },
  "/projects/case-studies": {
    title: "Construction Case Studies in Kenya",
    description:
      "Challenge, approach and outcome from Philgen supervision, feasibility, fit-out and drainage projects in Nairobi, Kiambu and Juja.",
    headline: "Real scope, real constraints, clear outcomes",
    label: "Case studies",
    image: "/img/pg/fitout-after.jpg",
  },
  "/projects/current": {
    title: "Current Construction Projects",
    description:
      "Active Philgen construction and supervision sites in Nairobi and Juja, with weekly owner reporting and a named project lead.",
    headline: "On site right now",
    label: "Current projects",
    image: "/img/pg/fitout-during.jpg",
  },
  "/projects/past": {
    title: "Completed Construction Projects",
    description:
      "Completed Philgen construction, supervision and consultation work across Nairobi, Kiambu, Juja and Greater Nairobi.",
    headline: "Completed work, documented handovers",
    label: "Past projects",
    image: "/img/pg/extension-after.jpg",
  },
  "/projects/future": {
    title: "Upcoming Projects and Open Build Slots",
    description:
      "See Philgen's upcoming construction pipeline and reserve a supervision or build slot for your Nairobi project early.",
    headline: "Reserve your build slot early",
    label: "Upcoming projects",
    image: "/img/pg/development.jpg",
  },
  "/projects/site-reports": {
    title: "Weekly Construction Site Reports with Photos",
    description:
      "How Philgen's weekly site reports work: dated photos, plain-language progress, risks flagged early and decisions you need to make.",
    headline: "See your site every week, from anywhere",
    label: "Site reports",
    image: "/img/pg/supervision.jpg",
  },
  "/projects/quality-assurance": {
    title: "Construction Quality Checks and Snagging",
    description:
      "The checkpoints Philgen signs off from foundations to finishes, plus snag lists and an owner walkthrough before handover.",
    headline: "Checked at every stage",
    label: "Quality assurance",
    image: "/img/pg/civil.jpg",
  },
  "/estimator": {
    title: "Construction Cost Calculator Kenya",
    description:
      "Free construction cost calculator for Kenya. Enter your floor area and project type to get an indicative range in KES in under a minute.",
    headline: "What will your project cost?",
    label: "Cost calculator",
    image: "/img/pg/design.jpg",
  },
  "/construction-cost-kenya": {
    title: "Cost of Building a House in Kenya: Prices per Sq Ft",
    description:
      "What it costs to build in Kenya, from Philgen's current guide rates per square foot, with worked examples for common house sizes and what moves the price.",
    headline: "The cost of building a house in Kenya",
    label: "Cost guide",
    image: "/img/pg/extension-during.jpg",
  },
  "/build-in-kenya-from-abroad": {
    title: "Build a House in Kenya from Abroad: Diaspora Supervision",
    description:
      "Living abroad and building in Kenya? Philgen supervises your site, sends weekly photo reports and gives you one engineer to call. From KES 8,000 a day.",
    headline: "Build at home while you live abroad",
    label: "For the diaspora",
    image: "/img/pg/hero-home.jpg",
  },
  "/contact": {
    title: "Contact Philgen for a Free Quote or Site Visit",
    description:
      "Call or WhatsApp +254798436384, email or send your project details for a free quote or site visit in Nairobi. We respond within 24 hours.",
    headline: "Get a free quote for your project",
    label: "Contact",
    image: "/img/pg/consultation.jpg",
  },
  "/team": {
    title: "Our Engineers and Project Leads",
    description:
      "Meet the practising engineers who lead every Philgen project, and see how our specialist ground team supports each build.",
    headline: "The engineers behind your build",
    label: "Our team",
    image: "/img/pg/project-management.jpg",
  },
  "/process": {
    title: "Our Construction Process, Step by Step",
    description:
      "From consultation and planning to supervised building and handover: what happens at each step of a Philgen project and what you approve.",
    headline: "From first call to final walkthrough",
    label: "Our process",
    image: "/img/pg/project-management.jpg",
  },
  "/guarantee": {
    title: "Our Construction Guarantee",
    description: "What Philgen commits to in writing on every project, from itemised quotes to snag-list handover.",
    headline: "What we commit to, in writing",
    label: "Our guarantee",
    image: "/img/pg/finishing.jpg",
  },
  "/why-philgen": {
    title: "Why Choose Philgen for Construction in Nairobi",
    description:
      "One accountable engineer, itemised quotes, weekly site proof and changes priced before they happen. See why clients choose Philgen.",
    headline: "One accountable team, no surprises",
    label: "Why Philgen",
    image: "/img/pg/hero-interior.jpg",
  },
  "/faq": {
    title: "Construction FAQs: Costs, Timelines and Supervision",
    description:
      "Straight answers on building costs, timelines, supervision, quotes and how Philgen handles changes on Kenyan construction projects.",
    headline: "Straight answers before you build",
    label: "FAQ",
    image: "/img/pg/consultation.jpg",
  },
  "/testimonials": {
    title: "Client Reviews and Testimonials",
    description: "What homeowners, businesses and developers say about working with Philgen on construction and supervision.",
    headline: "What our clients say",
    label: "Testimonials",
    image: "/img/pg/hero-interior.jpg",
  },
  "/blog": {
    title: "Construction Blog: Building in Kenya",
    description: "Articles from Philgen on planning, budgeting, supervising and finishing construction projects in Kenya.",
    headline: "Building in Kenya, explained",
    label: "Blog",
    image: "/img/pg/construction.jpg",
  },
  "/resources": {
    title: "Construction Guides, Checklists and Tools",
    description: "Free construction checklists, cost tools and guides for homeowners, businesses and developers building in Kenya.",
    headline: "Tools for a smoother build",
    label: "Resources",
    image: "/img/pg/design.jpg",
  },
  "/toolkit": {
    title: "Free Construction Checklists and Templates",
    description:
      "Free checklists for planning a build, vetting contractors, budgeting and keeping your Kenyan construction site safe.",
    headline: "Free checklists for your build",
    label: "Toolkit",
    image: "/img/pg/consultation.jpg",
  },
  "/specialties": {
    title: "Renovation, Fit-Out and Remote Supervision Specialists",
    description:
      "Specialist construction help from Philgen: home renovation, commercial fit-out, remote supervision and pre-purchase building checks.",
    headline: "Specialist help for specific projects",
    label: "Specialties",
    image: "/img/pg/hero-interior.jpg",
  },
  "/locations": {
    title: "Construction Services Across Kenya",
    description:
      "Philgen works in Nairobi, Juja, Kiambu and Greater Nairobi, with support by arrangement in Mombasa, Kisumu, Nakuru and Eldoret.",
    headline: "Where we build",
    label: "Locations",
    image: "/img/pg/roads.jpg",
  },
  "/for-homeowners": {
    title: "Home Building and Renovation for Homeowners in Nairobi",
    description:
      "Building or renovating a home in Nairobi? Get an itemised quote, one engineer in charge and weekly photo reports on progress.",
    headline: "Your home, built without the guesswork",
    label: "For homeowners",
    image: "/img/pg/extension-after.jpg",
  },
  "/for-businesses": {
    title: "Office and Shop Fit-Out for Businesses in Nairobi",
    description:
      "Commercial fit-out, repairs and project management for Nairobi businesses, with trades coordinated around your opening date.",
    headline: "Fit-outs that open on time",
    label: "For businesses",
    image: "/img/pg/fitout-after.jpg",
  },
  "/for-developers": {
    title: "Project Management for Property Developers in Kenya",
    description:
      "Technical oversight, project management and investor-ready progress reporting for property developers and investors in Kenya.",
    headline: "Oversight your investors can read",
    label: "For developers",
    image: "/img/pg/development.jpg",
  },
  "/careers": {
    title: "Construction Jobs and Subcontractor Opportunities",
    description: "Work with Philgen as a site specialist, tradesperson or subcontractor on projects across Greater Nairobi.",
    headline: "Build with us",
    label: "Careers",
    image: "/img/pg/steel.jpg",
  },
  "/privacy": {
    title: "Privacy Policy",
    description: "How Philgen collects, uses, stores and deletes your personal data, including chats with Beryl, under Kenya's Data Protection Act.",
    headline: "Privacy policy",
    label: "Philgen",
    image: "/img/pg/hero-home.jpg",
  },
  "/terms": {
    title: "Terms of Service",
    description: "The terms for using the Philgen website and how quotes, scopes and timelines are confirmed.",
    headline: "Terms of service",
    label: "Philgen",
    image: "/img/pg/hero-home.jpg",
  },
  "/cookies": {
    title: "Cookie Policy",
    description: "Which cookies the Philgen website uses, why, and how to accept or reject optional ones.",
    headline: "Cookie policy",
    label: "Philgen",
    image: "/img/pg/hero-home.jpg",
  },
  "/accessibility": {
    title: "Accessibility",
    description: "How Philgen keeps this website usable for everyone, and how to ask for help or report a problem.",
    headline: "Accessibility",
    label: "Philgen",
    image: "/img/pg/hero-home.jpg",
  },
  "/html-sitemap": {
    title: "Sitemap",
    description: "Every public page on the Philgen website in one place.",
    headline: "All pages",
    label: "Philgen",
    image: "/img/pg/hero-home.jpg",
  },
};

const serviceSeo: Record<string, { title: string; description: string }> = {
  consultation: {
    title: "Talk through a Nairobi build before you spend",
    description:
      "A Philgen engineer reviews your plot, budget and timeline, then writes what is feasible before you hire a contractor or start drawings.",
  },
  supervision: {
    title: "Site supervision with weekly photo notes",
    description:
      "Philgen watches Nairobi and Kiambu sites for quality, safety and progress, and sends photo notes so you can follow the work from anywhere.",
  },
  "project-management": {
    title: "One project manager for a Kenyan build",
    description:
      "Philgen coordinates contractors, budget and programme on Nairobi projects, with one named lead and changes priced before work continues.",
  },
  construction: {
    title: "House building and renovation in Nairobi",
    description:
      "Philgen builds and renovates homes and small commercial spaces around Nairobi, with an itemised quote and a named engineer on the job.",
  },
  design: {
    title: "Architectural and structural design in Nairobi",
    description:
      "Layout options and structural thinking for Kenyan approvals, so the rooms, loads and county file match before anyone starts on site.",
  },
  drawings: {
    title: "Project drawings and templates in Nairobi",
    description:
      "Philgen prepares architectural, structural, mechanical and electrical drawings for Kenyan sites. Starter templates included. Drawing packs from KSh 5,000.",
  },
  finishing: {
    title: "Interior and exterior finishing that lasts",
    description:
      "Floors, paint, ceilings, lighting and wet areas finished for Kenyan weather, with checks before the next trade covers the work.",
  },
  civil: {
    title: "Civil and structural support for Kenyan sites",
    description:
      "Drainage, access, foundations and sequencing help for plots where rain, load or a tight programme can stall the build.",
  },
  landscaping: {
    title: "Compound landscaping and outdoor works",
    description:
      "Paving, gardens and outdoor levels for Nairobi compounds, planned so rain leaves the house instead of sitting against it.",
  },
  mep: {
    title: "Electrical and mechanical installation oversight",
    description:
      "Philgen coordinates licensed electrical, plumbing and mechanical trades so power, water and drainage are sequenced with the build.",
  },
  maintenance: {
    title: "Building maintenance for homes and small businesses",
    description:
      "Call-outs and planned repairs for Nairobi properties, with one Philgen contact instead of chasing several handymen.",
  },
  drainage: {
    title: "Drainage and water systems that survive the rains",
    description:
      "Philgen repairs and installs drainage, sewer and water runs for compounds and estates, sized for access, depth and Kenyan storms.",
  },
  roads: {
    title: "Driveways, access roads and pavement works",
    description:
      "Base prep, drainage and a lasting finish for driveways and access roads around Nairobi, Juja and nearby estates.",
  },
  steel: {
    title: "Gates, frames and site steel fabrication",
    description:
      "Philgen fabricates and fits gates, frames and light structural steel so the metalwork matches the openings on site.",
  },
};

for (const s of coreServices) {
  const unique = serviceSeo[s.slug];
  pages[`/services/${s.slug}`] = {
    title: unique?.title ?? `${s.title} in Nairobi`,
    description: unique?.description ?? s.short,
    headline: s.title,
    label: s.priceNote.split(" · ")[0]!,
    image: s.image,
  };
}

pages["/services/drawings"] = {
  title: "Project drawings and templates in Nairobi",
  description:
    "Philgen prepares architectural, structural, mechanical and electrical drawings for Kenyan sites. Starter templates included. Drawing packs from KSh 5,000.",
  headline: "Drawings your builder can actually use",
  label: "From KSh 5,000",
  image: "/img/pg/design.jpg",
};

const locationImages = ["hero-commercial", "roads", "hero-home", "civil", "construction", "development"];
const locationSeo: Record<string, { title: string; description: string }> = {
  nairobi: {
    title: "Building and supervision across Nairobi",
    description:
      "Philgen builds, renovates and supervises sites across Nairobi, with drawings from KSh 5,000, itemised quotes and weekly photo reports.",
  },
  juja: {
    title: "Construction and site care in Juja",
    description:
      "From our Juja base, Philgen handles house builds, extensions and supervision, with drawing packs from KSh 5,000 and weekly photo notes.",
  },
  mombasa: {
    title: "Coastal project support in Mombasa",
    description:
      "Philgen supports Mombasa builds by arrangement: supervision, drawing reviews and a named engineer from the Nairobi team.",
  },
  kisumu: {
    title: "Western Kenya project coordination in Kisumu",
    description:
      "Need a Philgen engineer on a Kisumu site? We arrange supervision, drawing checks and progress reports around the Nairobi programme.",
  },
  nakuru: {
    title: "Rift Valley project support in Nakuru",
    description:
      "Philgen helps Nakuru owners keep a build on programme, with supervision visits, drawing reviews and plain progress notes.",
  },
  eldoret: {
    title: "North Rift construction oversight in Eldoret",
    description:
      "Eldoret projects can be supervised by arrangement, with Philgen checking drawings, site quality and the weekly report the owner reads.",
  },
};
fallbackLocations.forEach((l, i) => {
  const unique = locationSeo[l.slug];
  pages[`/locations/${l.slug}`] = {
    title: unique?.title ?? `Construction in ${l.city}`,
    description: unique?.description ?? l.intro,
    headline: `Construction in ${l.city}`,
    label: "Locations",
    image: `/img/pg/${locationImages[i % locationImages.length]}.jpg`,
  };
});

const specialtyImages: Record<string, string> = {
  "residential-renovation": "finishing",
  "commercial-fit-out": "fitout-after",
  "remote-supervision": "supervision",
  "pre-purchase-assessment": "consultation",
};
for (const s of fallbackSpecialties) {
  pages[`/specialties/${s.slug}`] = {
    title: `${s.title} in Kenya`,
    description: `${s.description} Includes ${s.whats_included.charAt(0).toLowerCase()}${s.whats_included.slice(1)}. For ${s.who_for.charAt(0).toLowerCase()}${s.who_for.slice(1)}, by Philgen.`,
    headline: s.title,
    label: "Specialty",
    image: `/img/pg/${specialtyImages[s.slug] ?? "construction"}.jpg`,
  };
}

for (const t of fallbackToolkit) {
  pages[`/toolkit/${t.slug}`] = {
    title: `Free ${t.title}`,
    description: `${t.description} Free from Philgen, for homeowners and site leads building in Kenya.`,
    headline: t.title,
    label: "Free from Philgen",
    image: "/img/pg/design.jpg",
  };
}

for (const m of teamMembers) {
  pages[`/team/${m.slug}`] = {
    title: `${m.name}, ${m.role.split(" · ")[0]}`,
    description: m.bio,
    headline: m.name,
    label: m.role.split(" · ")[0]!,
    image: "/img/pg/project-management.jpg",
  };
}

const portfolio: [slug: string, title: string, description: string, image: string][] = [
  [
    "nairobi-home-extension-supervision",
    "Nairobi Home Extension Supervision",
    "Weekly quality and progress oversight for a residential extension in Nairobi: scope, Philgen's role and the outcome.",
    "/img/portfolio-1.jpg",
  ],
  [
    "feasibility-consultation-kiambu",
    "Kiambu Feasibility Consultation",
    "Feasibility, sequencing and cost-range advice before building in Kiambu: scope, Philgen's role and the outcome.",
    "/img/portfolio-2.jpg",
  ],
  [
    "commercial-fitout-pm",
    "Commercial Fit-Out Project Management",
    "Full coordination of trades, schedule and budget for a Nairobi commercial fit-out: scope, Philgen's role and the outcome.",
    "/img/portfolio-3.jpg",
  ],
  [
    "juja-drainage-pavement",
    "Juja Compound Drainage and Pavement",
    "Drainage runs, re-grading and rebuilt pavement for a compound in Juja: scope, Philgen's role and the outcome.",
    "/img/portfolio-5.jpg",
  ],
];
for (const [slug, title, description, image] of portfolio) {
  pages[`/portfolio/${slug}`] = { title, description, headline: title, label: "Case study", image };
}

export const seoPages: Readonly<Record<string, SeoPage>> = pages;

/** "/services/drainage" -> "services-drainage" */
export function ogKey(path: string) {
  return path === "/" ? "home" : path.slice(1).replace(/\//g, "-");
}

/** The page's own share image, or its nearest parent's. */
export function ogImagePath(path: string) {
  let current = path;
  while (current && current !== "/") {
    if (pages[current]) return `/og/${ogKey(current)}.jpg`;
    current = current.slice(0, current.lastIndexOf("/"));
  }
  return "/og/home.jpg";
}
