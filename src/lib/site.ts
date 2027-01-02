import { resolveServiceSlug } from "./service-urls";

export const siteConfig = {
  name: "Philgen",
  legalName: "Philgen Constructions Ltd",
  tagline: "Building a better tomorrow",
  description:
    "Youth-driven construction and engineering in Nairobi — consultation, project drawings from KSh 5,000, site supervision, project management, maintenance, drainage, and full-package delivery from design to handover.",
  email: "info@philgenconstructions.co.ke",
  emailSecondary: "contact.philgen@gmail.com",
  phone: "+254798436384",
  phoneDisplay: "+254798436384",
  phoneE164: "+254798436384",
  address: "P.O. Box 49605–00100, Nairobi, Kenya",
  physicalArea: "Nairobi · Juja · Surrounding counties",
  physicalNote: "Service area includes Juja and Greater Nairobi (office Phase 2).",
  serviceArea: "Nairobi · Juja · Kiambu · Greater Nairobi metro",
  responseTime: "We respond within 24 hours.",
  hours: "Mon - Fri, 8:00 am - 9:00 pm",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://philgen.vercel.app"),
  domain: "www.philgenconstructions.co.ke",
  social: {
    // Leave empty until real profile URLs exist — SocialLinks hides bare roots
    facebook: "",
    twitter: "",
    instagram: "",
    linkedin: "",
    youtube: "",
    whatsapp: "https://wa.me/254798436384",
  },
  mission:
    "To deliver high-quality, affordable, and technologically advanced construction solutions that exceed client expectations while fostering integrity, excellence, and sustainable development.",
  vision:
    "To become Kenya’s leading youth-driven construction and engineering company, revolutionizing the built environment through innovation, smart technology, and sustainable construction.",
  /** Honest public counters — keep in sync with real delivery capacity */
  stats: {
    specialists: 47,
    specialistsLabel: "Specialists",
    happyClients: 9,
    happyClientsLabel: "Happy Clients",
    completedProjects: 13,
    completedProjectsLabel: "Completed Projects",
    activeProjects: 2,
    activeProjectsLabel: "Active Projects",
    coreLeaders: 2,
  },
  aboutHeadline: "Lean leadership. Specialist depth.",
  aboutSupport:
    "Two project leads run every engagement end-to-end, backed by a ground team of specialists for trades, drainage, maintenance, and site works across the services we offer.",
  values: [
    {
      title: "Reliability",
      body: "Show up. Deliver. Communicate when things change.",
    },
    {
      title: "Quality",
      body: "Do it right the first time. No shortcuts that compromise safety or standard.",
    },
    {
      title: "Integrity",
      body: "Honest quotes. Honest timelines. Honest about what we can and cannot do.",
    },
    {
      title: "Safety",
      body: "Safety first on every site, every task, every day.",
    },
    {
      title: "Communication",
      body: "Keep clients informed at every stage of the project.",
    },
  ],
} as const;

export type PhilgenService = {
  slug: string;
  title: string;
  short: string;
  description: string;
  targetCustomer: string;
  problemSolved: string;
  pricingModel: string;
  priceFromKes: number;
  priceNote: string;
  image: string;
  isCore?: boolean;
};

/** Full public catalog — every slug has a detail page + KES guide pricing */
export const coreServices: readonly PhilgenService[] = [
  {
    slug: "consultation",
    title: "Construction Consultation",
    short: "Feasibility, cost estimation, and planning before you break ground.",
    description:
      "Advice on project feasibility, cost estimation, planning, sequencing, and contractor selection for Kenyan sites.",
    targetCustomer:
      "Homeowners planning a project; businesses planning construction work; investors evaluating property.",
    problemSolved:
      "Uncertainty about cost, timeline, feasibility, or process.",
    pricingModel: "Fixed consultation fee",
    priceFromKes: 15000,
    priceNote: "From KES 15,000 per session · Full written brief from KES 35,000",
    image: "/img/pg/consultation.jpg",
    isCore: true,
  },
  {
    slug: "supervision",
    title: "Site Supervision",
    short: "On-site oversight, quality control, and progress tracking.",
    description:
      "Oversight of construction work on site; quality control; progress tracking; safety compliance with weekly photo reports.",
    targetCustomer:
      "Owners who cannot be on site; contractors needing oversight; remote property owners.",
    problemSolved:
      "No one on site ensuring quality; delays unnoticed; safety issues missed.",
    pricingModel: "Daily / weekly site presence",
    priceFromKes: 8000,
    priceNote: "From KES 8,000 / day · Weekly packages from KES 35,000",
    image: "/img/pg/supervision.jpg",
    isCore: true,
  },
  {
    slug: "project-management",
    title: "Project Management",
    short: "Full coordination — schedule, budget, contractors, communication.",
    description:
      "Full coordination of a construction project: scheduling, contractor management, budget tracking, and client communication.",
    targetCustomer:
      "Homeowners; businesses; developers who need a single point of accountability.",
    problemSolved:
      "Coordination chaos; budget overruns; contractors not aligned.",
    pricingModel: "Percentage of project or monthly retainer",
    priceFromKes: 120000,
    priceNote: "From KES 120,000 / month · or 3–6% of project value",
    image: "/img/pg/project-management.jpg",
    isCore: true,
  },
  {
    slug: "construction",
    title: "Construction & Renovation",
    short: "Build and renovate residential, commercial, and light industrial spaces.",
    description:
      "From groundbreaking to finishing for residential, commercial, and light industrial facilities across Nairobi and environs.",
    targetCustomer: "Homeowners, landlords, and small commercial clients.",
    problemSolved: "Fragmented trades and unclear accountability on builds and renovations.",
    pricingModel: "Quoted per scope (BOQ / package)",
    priceFromKes: 4500,
    priceNote: "Indicative from KES 4,500 / sqft (shell & core varies by spec)",
    image: "/img/pg/construction.jpg",
  },
  {
    slug: "design",
    title: "Architectural & Structural Design",
    short: "Plans, detailing, and structural thinking before you build.",
    description:
      "Functional design support with drawings, layout options, and coordination with structural requirements for Kenyan approvals.",
    targetCustomer: "Clients starting design or needing redesign before permits.",
    problemSolved: "Building without clear drawings or structural clarity.",
    pricingModel: "Fixed design package",
    priceFromKes: 80000,
    priceNote: "From KES 80,000 for residential concept packs · larger scopes quoted",
    image: "/img/pg/design.jpg",
  },
  {
    slug: "drawings",
    title: "Project Drawings",
    short: "Architectural, structural, mechanical and electrical drawings, plus ready templates.",
    description:
      "We prepare the drawings a Kenyan site actually needs: floor plans, structural details, mechanical and electrical layouts, plumbing, drainage and as-built updates. Free sample plans and brief templates can be previewed on the drawings page.",
    targetCustomer:
      "Homeowners, landlords, developers and contractors who need clear drawings before approvals, quotes or construction.",
    problemSolved:
      "Sites stall when drawings are missing, incomplete, or split across people who never coordinated them.",
    pricingModel: "Fixed drawing pack",
    priceFromKes: 5000,
    priceNote: "From KSh 5,000 for a starter drawing pack · larger sets quoted after we see the site",
    image: "/img/pg/design.jpg",
  },
  {
    slug: "finishing",
    title: "Interior & Exterior Finishing",
    short: "Premium finishes that last in Kenyan climate.",
    description:
      "Flooring, painting, ceilings, lighting, façades, and wet-area finishing with quality checkpoints.",
    targetCustomer: "Owners at finishing stage or refreshing existing spaces.",
    problemSolved: "Poor finishing quality and waterproofing failures.",
    pricingModel: "Package or rate card by room/area",
    priceFromKes: 2500,
    priceNote: "From KES 2,500 / sqft finishing band (spec-dependent)",
    image: "/img/pg/finishing.jpg",
  },
  {
    slug: "civil",
    title: "Civil & Structural Engineering",
    short: "Infrastructure and structural coordination support.",
    description:
      "Support on drainage, access, foundations coordination, and civil works sequencing for safer delivery.",
    targetCustomer: "Developers and owners with civil or structural complexity.",
    problemSolved: "Site works that fail under rain, load, or poor sequencing.",
    pricingModel: "Scoped engineering support fee",
    priceFromKes: 100000,
    priceNote: "From KES 100,000 depending on site complexity",
    image: "/img/pg/civil.jpg",
  },
  {
    slug: "landscaping",
    title: "Landscaping & Outdoor Development",
    short: "Outdoor spaces, paving, and soft landscaping.",
    description:
      "Garden design, paving, drainage-aware outdoor structures, and finishing for compounds and commercial exteriors.",
    targetCustomer: "Home and commercial clients upgrading outdoor areas.",
    problemSolved: "Outdoor spaces that flood, crack, or look unfinished.",
    pricingModel: "Quoted per outdoor package",
    priceFromKes: 150000,
    priceNote: "From KES 150,000 for modest compound upgrades",
    image: "/img/pg/landscaping.jpg",
  },
  {
    slug: "mep",
    title: "Electrical & Mechanical Installations",
    short: "Coordinated MEP installation oversight.",
    description:
      "Coordination and supervision for electrical, plumbing, and mechanical works by licensed trades.",
    targetCustomer: "Clients needing safe MEP integration on new builds or renovations.",
    problemSolved: "Unsafe or poorly sequenced electrical and plumbing works.",
    pricingModel: "Supervision fee or package quote",
    priceFromKes: 45000,
    priceNote: "Supervision from KES 45,000 / week · full MEP packages quoted",
    image: "/img/pg/mep.jpg",
  },
  {
    slug: "maintenance",
    title: "Building & Site Maintenance",
    short: "Ongoing repairs and upkeep so buildings stay safe and usable.",
    description:
      "Planned and reactive maintenance for residential and light commercial properties — repairs, inspections, and keep-running works coordinated by Philgen with specialist trades on site.",
    targetCustomer:
      "Homeowners, landlords, and small businesses that need reliable upkeep without managing multiple contractors.",
    problemSolved:
      "Deferred repairs, unreliable handymen, and no single accountable contact for maintenance.",
    pricingModel: "Call-out fee or monthly retainer",
    priceFromKes: 12000,
    priceNote: "From KES 12,000 per call-out · retainers quoted by property size",
    image: "/img/pg/maintenance.jpg",
  },
  {
    slug: "drainage",
    title: "Water & Drainage Systems",
    short: "Drainage, sewer, and water system installation and remediation.",
    description:
      "Design-aware installation and repair of drainage, sewer, and related water systems for estates, compounds, and commercial sites — including works that stop flooding and keep sites compliant.",
    targetCustomer:
      "Estate managers, homeowners, and developers with drainage or sewer failures.",
    problemSolved:
      "Flooding, blocked drains, failed sewer runs, and outdoor works that do not shed water correctly.",
    pricingModel: "Quoted per system / run",
    priceFromKes: 85000,
    priceNote: "From KES 85,000 depending on length, depth, and access",
    image: "/img/pg/drainage.jpg",
  },
  {
    slug: "roads",
    title: "Road & Pavement Works",
    short: "Access roads, driveways, and pavement finishing.",
    description:
      "Construction and repair of access roads, driveways, walkways, and pavement works with attention to base prep, drainage, and lasting finish for Kenyan conditions.",
    targetCustomer: "Home compounds, estates, and light commercial sites needing durable access.",
    problemSolved: "Failed pavements, poor access, and surfaces that break up after rains.",
    pricingModel: "Quoted per sqm / package",
    priceFromKes: 3500,
    priceNote: "Indicative from KES 3,500 / sqm (spec and base prep dependent)",
    image: "/img/pg/roads.jpg",
  },
  {
    slug: "steel",
    title: "Steel Fabrication",
    short: "Structural and architectural steel fabricated to site needs.",
    description:
      "Fabrication and installation coordination for gates, frames, light structural steel, and related metal works aligned with the wider construction programme.",
    targetCustomer: "Clients needing steel elements as part of a build, renovation, or security upgrade.",
    problemSolved: "Misaligned steel works delayed by separate vendors and poor site fit.",
    pricingModel: "Quoted per piece / tonnage",
    priceFromKes: 45000,
    priceNote: "From KES 45,000 for modest gate/frame packages · larger scopes quoted",
    image: "/img/pg/steel.jpg",
  },
] as const;

export const showcaseServices = coreServices.map((s) => ({
  title: s.title,
  image: s.image,
  href: `/services/${s.slug}`,
  body: s.description,
  priceNote: s.priceNote,
}));

export function getServiceBySlug(slug: string) {
  const canonical = resolveServiceSlug(slug);
  return coreServices.find((s) => s.slug === canonical);
}

export type TeamPastProject = {
  title: string;
  location: string;
  year: string;
  summary: string;
};

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  image: string;
  /** Used when primary image is not yet on disk */
  imageFallback?: string;
  bio: string;
  headline: string;
  engineeringFocus: string;
  capabilities: readonly string[];
  pastProjects: readonly TeamPastProject[];
  approach: readonly string[];
  hobbies: readonly string[];
  talents: readonly string[];
  locations: readonly string[];
  education: string;
  languages: readonly string[];
  quote: string;
};

/** Core delivery leads — specialist trades are engaged per project from our ground network */
export const teamMembers: readonly TeamMember[] = [
  {
    slug: "phillip-kihara",
    name: "Phillip Kihara",
    role: "Practicing Civil & Structural Engineer · CEO & Delivery Lead",
    image: "/img/team/phillip.jpg",
    imageFallback: "/img/user.jpg",
    bio: "Owns client relationships, scope clarity, and end-to-end delivery accountability from first call to handover.",
    headline: "Engineer-led delivery with one accountable lead on every engagement.",
    engineeringFocus:
      "Civil & structural design leadership, architectural coordination, surveys and BQs, soil investigation liaison, road works programming, and end-to-end delivery across Greater Nairobi.",
    capabilities: [
      "Structural design & detailing",
      "Architectural design coordination",
      "Topographical & building surveys",
      "Bills of Quantities (BQ) preparation & review",
      "Soil tests & geotechnical liaison",
      "Road works, pavement & access design support",
      "Construction consultation & feasibility",
      "End-to-end project management",
      "Budget tracking & transparent client updates",
      "Contractor & specialist coordination",
      "Quality checkpoints & handover readiness",
      "Maintenance & drainage programme planning",
      "Renovation and light commercial delivery",
    ],
    pastProjects: [
      {
        title: "Residential renovation & finishing package",
        location: "Nairobi",
        year: "2024",
        summary:
          "Full interior/exterior refresh with MEP coordination and structured weekly client reporting.",
      },
      {
        title: "Compound drainage remediation",
        location: "Juja",
        year: "2024",
        summary:
          "Regraded runoff paths and installed drainage runs to stop seasonal flooding around existing structures.",
      },
      {
        title: "New build shell coordination",
        location: "Kiambu County",
        year: "2023",
        summary:
          "Managed trades sequencing from foundation to roof line with documented quality gates at each milestone.",
      },
    ],
    approach: [
      "Start with a written scope and realistic timeline before mobilising on site.",
      "One lead owns communication — you always know who to call.",
      "Deploy specialists from our ground network only where the job needs them.",
      "Photo-document progress and flag variances early, not at handover.",
    ],
    hobbies: ["Technical reading", "Cycling", "Local football"],
    talents: ["Clear client communication", "Scope decomposition", "Programme pacing under pressure"],
    locations: ["Nairobi", "Juja", "Kiambu", "Greater Nairobi metro"],
    education:
      "Diploma in Civil Engineering (Class of 2022) · ongoing professional development in project delivery and site safety.",
    languages: ["English", "Swahili"],
    quote:
      "Clients don’t need more noise on site — they need one engineer who owns the answer and shows up when it counts.",
  },
  {
    slug: "gideon-matito",
    name: "Gideon Matito",
    role: "Practicing Civil Engineer · Site & Programme Lead",
    image: "/img/team/gideon.jpg",
    imageFallback: "/img/team-4.jpg",
    bio: "Runs site programmes, specialist rosters, and quality checkpoints so every trade moves in step.",
    headline: "Site discipline and programme control — engineered, not improvised.",
    engineeringFocus:
      "On-site supervision, daily programme control, specialist rostering, safety culture, and workmanship standards for builds, maintenance, and drainage works.",
    capabilities: [
      "Site supervision & daily reporting",
      "Specialist trade rostering",
      "Quality control & snag management",
      "Safety compliance on active sites",
      "Drainage & civil works sequencing",
      "Road, pavement & access coordination",
      "Steel fabrication install oversight",
    ],
    pastProjects: [
      {
        title: "Estate access road & pavement",
        location: "Juja",
        year: "2024",
        summary:
          "Base prep, drainage-aware paving, and compaction checks for durable compound access after heavy rains.",
      },
      {
        title: "Water & sewer line installation",
        location: "Nairobi",
        year: "2023",
        summary:
          "Supervised trenching, bedding, and testing with trade specialists; kept neighbour access open throughout.",
      },
      {
        title: "Multi-trade renovation supervision",
        location: "Nairobi",
        year: "2023",
        summary:
          "Coordinated electrical, plumbing, and finishing crews with daily snag lists until client sign-off.",
      },
    ],
    approach: [
      "Plan the week on paper before boots hit the ground.",
      "Match the right specialist to each task — no generic labour where skill matters.",
      "Hold safety and quality briefings at the start of every active phase.",
      "Close snags in order of structural risk, not convenience.",
    ],
    hobbies: ["Hiking", "Photography", "Community football"],
    talents: ["Site organisation", "Trade coordination", "Calm under weather delays"],
    locations: ["Nairobi", "Juja", "Ruiru", "Thika Road corridor"],
    education:
      "Diploma in Civil Engineering (Class of 2022) · site supervision and drainage install practice across Philgen engagements.",
    languages: ["English", "Swahili"],
    quote:
      "A programme only works when site reality is measured every day — we run sites with that discipline.",
  },
];

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return teamMembers.find((m) => m.slug === slug);
}

export const faqs = [
  {
    q: "How do you keep costs from creeping past the estimate?",
    a: "Every engagement starts with an itemized, fixed-scope quote before work begins. If site conditions change once we open a wall or dig a footing, we stop, document the issue, and price it before continuing — you approve every change in writing before we spend on it. Weekly progress notes keep budget and programme visible.",
  },
  {
    q: "What services does PhilGen Constructions offer?",
    a: "Consultation, project drawings, site supervision, project management, construction and renovation, design support, finishing, civil and structural coordination, landscaping, electrical and mechanical installations, building maintenance, water and drainage systems, road and pavement works, and steel fabrication. Starter drawing packs begin at KSh 5,000.",
  },
  {
    q: "Who handles my project day to day?",
    a: "Two project leads run Philgen engagements. On the ground we deploy specialists from our network (about 47 trades and site specialists) for the skills each job needs — including maintenance and drainage installations.",
  },
  {
    q: "How do I get a quote for my project?",
    a: "Request a free consultation via phone, email, or the contact form. We’ll discuss requirements and provide a detailed quotation based on scope, materials, and labor.",
  },
  {
    q: "How long does a construction project take?",
    a: "Timelines depend on size and complexity. Small renovations may take weeks; larger builds can take months. We provide a schedule after the initial consultation.",
  },
  {
    q: "Are you licensed and insured?",
    a: "We pursue and maintain the professional requirements needed for the services we offer, and only accept work we are qualified to deliver.",
  },
  {
    q: "Do you prepare project drawings, and what do they cost?",
    a: "Yes. We draw architectural, structural, mechanical, electrical, plumbing and drainage sheets, and we share starter templates. A simple starter pack begins at KSh 5,000. Larger or coordinated sets are quoted after we read the brief.",
  },
] as const;

export const budgetRanges = [
  "Under KES 500,000",
  "KES 500,000 – 2,000,000",
  "KES 2,000,000 – 10,000,000",
  "KES 10,000,000+",
  "Not sure yet",
] as const;

export const heroSlides = [
  {
    image: "/img/carousel-1.jpg",
    eyebrow: "Philgen Constructions · Nairobi",
    title: "Turn your dream project into reality",
    body: "Engineer-led builds with clear quotes, weekly site proof, and one accountable team from first conversation to handover.",
  },
  {
    image: "/img/carousel-2.jpg",
    eyebrow: "Design · Build · Deliver",
    title: "More than construction — we build what lasts",
    body: "Residential, commercial, and industrial work planned in detail before ground is broken — then delivered on schedule.",
  },
  {
    image: "/img/carousel-3.jpg",
    eyebrow: "Trusted across Greater Nairobi",
    title: "Craftsmanship with the accountability of a general contractor",
    body: "Thoughtful planning, disciplined supervision, and finishing that still looks sharp years later.",
  },
] as const;
