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
      "Thirteen construction and engineering services with guide prices in KES: supervision, project management, building, renovation, drainage, roads, steel and more.",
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
      "Call 020-800 9494, WhatsApp 0798 436 384, email or send your project details for a free quote or site visit in Nairobi. We respond within 24 hours.",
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

for (const s of coreServices) {
  pages[`/services/${s.slug}`] = {
    title: `${s.title} in Nairobi`,
    description: `${s.short} ${s.priceNote.split(" · ")[0]!.replace(/\s*\([^)]*\)/, "")}. Itemised quotes from Philgen, Nairobi.`,
    headline: s.title,
    label: s.priceNote.split(" · ")[0]!,
    image: s.image,
  };
}

const locationImages = ["hero-commercial", "roads", "hero-home", "civil", "construction", "development"];
fallbackLocations.forEach((l, i) => {
  const local = l.slug === "nairobi" || l.slug === "juja";
  pages[`/locations/${l.slug}`] = {
    title: `Construction Company in ${l.city}`,
    description: local
      ? `Building, renovation, site supervision and project management in ${l.city} from Philgen's engineers. Itemised quotes and weekly photo reports.`
      : `Site supervision, project management and construction support in ${l.city}, by arrangement with Philgen's Nairobi engineers.`,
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
