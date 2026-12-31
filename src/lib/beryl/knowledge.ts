import { createClient } from "@supabase/supabase-js";
import {
  fallbackEstimatorRates,
  fallbackLocations,
  fallbackSpecialties,
  fallbackToolkit,
  processSteps,
} from "@/lib/marketing-content";
import {
  caseStudies,
  portfolioFallback,
  qaCheckpoints,
  siteReportFeatures,
} from "@/lib/projects";
import { coreServices, faqs, siteConfig, teamMembers } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

export type KnowledgeDoc = {
  title: string;
  path: string;
  body: string;
};

export type EstimatorRateRow = {
  project_type: string;
  base_rate_per_sqft: number;
  label: string;
};

type Knowledge = { docs: KnowledgeDoc[]; rates: EstimatorRateRow[] };

const CACHE_MS = 10 * 60 * 1000;
let cache: { at: number; value: Knowledge } | null = null;

/** Anonymous client: Beryl can only ever read what the public site can read. */
function publicDb() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function staticDocs(): KnowledgeDoc[] {
  return [
    ...coreServices.map((s) => ({
      title: s.title,
      path: `/services/${s.slug}`,
      body: `${s.description} For: ${s.targetCustomer} Solves: ${s.problemSolved} Pricing model: ${s.pricingModel}. Guide price: ${s.priceNote}.`,
    })),
    ...faqs.map((f) => ({ title: f.q, path: "/faq", body: f.a })),
    ...teamMembers.map((m) => ({
      title: `${m.name}, ${m.role}`,
      path: `/team/${m.slug}`,
      body: `${m.bio} Focus: ${m.engineeringFocus} Education: ${m.education} Languages: ${m.languages.join(", ")}. Areas: ${m.locations.join(", ")}.`,
    })),
    ...caseStudies.map((c) => ({
      title: `Case study: ${c.title} (${c.location})`,
      path: "/projects/case-studies",
      body: `Challenge: ${c.challenge} Approach: ${c.approach} Outcome: ${c.outcome}`,
    })),
    {
      title: "Our process, stage by stage: how a project works",
      path: "/process",
      body: processSteps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join(" "),
    },
    {
      title: "Guarantee, warranty and defects period",
      path: "/guarantee",
      body: "Commitments: honest scope and budget communication before work starts; safety-first practices on every supervised site; documented progress updates on the agreed cadence; snag tracking through practical completion; no work accepted that we are not qualified to deliver. Manufacturer warranties on materials pass through from suppliers. Contractual defect periods are defined in the signed agreement.",
    },
    {
      title: "Weekly site reports for remote and diaspora owners",
      path: "/projects/site-reports",
      body: siteReportFeatures.map((f) => `${f.title}: ${f.body}`).join(" "),
    },
    {
      title: "Quality assurance checkpoints",
      path: "/projects/quality-assurance",
      body: qaCheckpoints.map((q) => `${q.step}: ${q.checks.join("; ")}.`).join(" "),
    },
    {
      title: "Careers, jobs, internships and subcontractors",
      path: "/careers",
      body: `No open roles are posted right now. Send a CV and trade to ${siteConfig.email} and the team will reach out when a fit appears. Licensed subcontractors with references and safety records can apply to join the approved vendor list. Graduates and interns: email with institution and availability.`,
    },
    {
      title: "Client portal: existing clients, invoices, documents, tickets",
      path: "/portal",
      body: "Existing clients sign in at /login to see their projects, documents, invoices and billing, messages, snag lists and support tickets. A new request can be started at /portal/request-project. Forgotten passwords: /forgot-password.",
    },
    {
      title: "Privacy and personal data",
      path: "/privacy",
      body: "Contact details are used to respond to enquiries and deliver services and are not sold. Data is processed under Kenya's Data Protection Act, 2019. Chats with Beryl are saved for the team and deleted after 12 months. Access, correction or deletion requests go to the company email.",
    },
    ...fallbackToolkit.map((t) => ({
      title: `Toolkit: ${t.title}`,
      path: `/toolkit/${t.slug}`,
      body: t.description,
    })),
    ...buildingGuidance,
  ];
}

/**
 * General building guidance, kept deliberately high level. The blog posts are
 * not used as a source: they share one template and hold no topic detail yet.
 */
const buildingGuidance: KnowledgeDoc[] = [
  {
    title: "Permits and approvals before building in Kenya (county, NCA, NEMA)",
    path: "/services/consultation",
    body: "General guide, confirm for each site: 1) County government approval of the architectural and structural plans, prepared by registered professionals, usually with proof of land ownership. 2) Registration of the project with the National Construction Authority (NCA), using a registered contractor. 3) NEMA environmental approval where the type or size of project requires it. 4) County inspections during the build and an occupation certificate at the end. Fees, forms and timelines differ by county and change, so Philgen can confirm what applies during a consultation.",
  },
  {
    title: "Choosing a contractor, contracts, payments and variations",
    path: "/services/consultation",
    body: "Start with a written scope. Compare quotes on what they exclude, not only the total; ask what is missing if one is far lower. Avoid large advances without milestones: tie payments to visible progress. Agree how variations are priced before they happen and put each one in writing. Keep photos, delivery notes and weekly reports. Have one accountable supervisor. Use the snag list at handover.",
  },
  {
    title: "Budget contingency and hidden costs",
    path: "/services/consultation",
    body: "Many projects hold a contingency of 5 to 15 percent depending on uncertainty. Ground conditions, finishes, approvals, access and changes made during the build move the cost most.",
  },
];

async function load(): Promise<Knowledge> {
  const docs = staticDocs();
  let rates: EstimatorRateRow[] = fallbackEstimatorRates.map((r) => ({ ...r }));
  const db = publicDb();

  const [faqRes, rateRes, locRes, specRes, projRes] = db
    ? await Promise.all([
        db.from("philgen_faqs").select("question, answer").eq("is_published", true),
        db
          .from("philgen_estimator_config")
          .select("project_type, base_rate_per_sqft, label")
          .eq("is_active", true),
        db.from("philgen_locations").select("slug, city, intro").eq("is_active", true),
        db
          .from("philgen_specialties")
          .select("slug, title, description, who_for, problem_solved, whats_included")
          .eq("is_active", true),
        db
          .from("philgen_projects")
          .select("slug, title, scope, project_type")
          .eq("is_portfolio", true)
          .eq("is_published", true),
      ])
    : [null, null, null, null, null];

  for (const f of faqRes?.data ?? []) {
    docs.push({ title: f.question, path: "/faq", body: f.answer });
  }
  if (rateRes?.data?.length) {
    rates = rateRes.data.map((r) => ({
      project_type: r.project_type,
      base_rate_per_sqft: Number(r.base_rate_per_sqft),
      label: r.label,
    }));
  }
  for (const l of locRes?.data?.length ? locRes.data : fallbackLocations) {
    docs.push({
      title: `Location: ${l.city}`,
      path: `/locations/${l.slug}`,
      body: l.intro,
    });
  }
  for (const s of specRes?.data?.length ? specRes.data : fallbackSpecialties) {
    docs.push({
      title: `Specialty: ${s.title}`,
      path: `/specialties/${s.slug}`,
      body: `${s.description} For: ${s.who_for}. Solves: ${s.problem_solved}. Includes: ${s.whats_included}.`,
    });
  }
  for (const p of projRes?.data?.length ? projRes.data : portfolioFallback) {
    docs.push({
      title: `Portfolio project: ${p.title}`,
      path: `/portfolio/${p.slug}`,
      body: `${p.scope} Type: ${p.project_type}.`,
    });
  }

  return { docs, rates };
}

export async function getKnowledge(): Promise<Knowledge> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.value;
  try {
    const value = await load();
    cache = { at: Date.now(), value };
    return value;
  } catch (err) {
    console.error("[beryl] knowledge load failed", err);
    return (
      cache?.value ?? {
        docs: staticDocs(),
        rates: fallbackEstimatorRates.map((r) => ({ ...r })),
      }
    );
  }
}

const STOP = new Set(
  "a an and are as at be by can do does for from have how i if in is it me my of on or our so that the their they this to we what when where which who will with you your about need want philgen".split(
    " ",
  ),
);

function terms(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map((t) => (t.length > 4 ? t.replace(/(ing|ers|er|ies|es|s)$/, "") : t));
}

/** The part of a long document that mentions the most query terms. */
function excerpt(body: string, query: string[], size = 800): string {
  if (body.length <= size) return body;
  const lower = body.toLowerCase();
  let best = 0;
  let bestScore = -1;
  for (let start = 0; start < body.length; start += size / 2) {
    const chunk = lower.slice(start, start + size);
    const score = query.filter((t) => chunk.includes(t)).length;
    if (score > bestScore) {
      best = start;
      bestScore = score;
    }
  }
  const from = best === 0 ? 0 : body.indexOf(" ", best) + 1;
  return `${from ? "…" : ""}${body.slice(from, from + size).trim()}…`;
}

export async function searchKnowledge(query: string, limit = 4) {
  const { docs } = await getKnowledge();
  const wanted = [...new Set(terms(query))];
  if (wanted.length === 0) return [];

  const indexed = docs.map((doc) => ({
    doc,
    title: terms(doc.title),
    body: new Set(terms(doc.body)),
  }));
  const weight = new Map(
    wanted.map((t) => {
      const hits = indexed.filter((d) => d.title.includes(t) || d.body.has(t)).length;
      return [t, Math.log(1 + docs.length / (1 + hits))];
    }),
  );

  return indexed
    .map(({ doc, title, body }) => ({
      doc,
      score: wanted.reduce((sum, t) => {
        const w = weight.get(t) ?? 0;
        return sum + (title.includes(t) ? w * 3 : 0) + (body.has(t) ? w : 0);
      }, 0),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ doc }) => ({
      title: doc.title,
      path: doc.path,
      text: excerpt(doc.body, wanted),
    }));
}

/** Facts Beryl always has in view. Everything longer is fetched with a tool. */
export function coreFacts(): string {
  const services = coreServices
    .map((s) => `- ${s.title} (/services/${s.slug}): ${s.short} ${s.priceNote}`)
    .join("\n");
  const team = teamMembers.map((m) => `${m.name} (${m.role})`).join("; ");

  return `Company: ${siteConfig.legalName}. ${siteConfig.description}
Phone: ${siteConfig.phoneDisplay}. WhatsApp: ${whatsappHref()}. Email: ${siteConfig.email}.
Postal address: ${siteConfig.address}. Hours: ${siteConfig.hours}. ${siteConfig.responseTime}
Main service area: ${siteConfig.serviceArea}, plus Machakos and Kajiado. Mombasa, Kisumu, Nakuru and Eldoret are supported by arrangement, so the team must confirm.
Track record: ${siteConfig.stats.completedProjects} completed projects, ${siteConfig.stats.activeProjects} active, ${siteConfig.stats.happyClients} happy clients, a network of about ${siteConfig.stats.specialists} specialists.
Leads: ${team}.
Process: ${processSteps.map((s) => s.title).join(" > ")}.
Quotes: itemised and fixed-scope after a consultation or site visit. Every change is priced and approved in writing first.

Services and guide prices (KES):
${services}

Pages: /contact?intent=quote (quote), /contact?intent=site-visit (site visit), /estimator, /construction-cost-kenya (cost guide), /build-in-kenya-from-abroad (diaspora clients), /projects, /team, /faq, /process, /guarantee, /careers, /login (existing clients).`;
}
