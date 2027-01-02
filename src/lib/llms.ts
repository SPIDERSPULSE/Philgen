import { fallbackEstimatorRates, fallbackLocations, fallbackSpecialties, processSteps } from "@/lib/marketing-content";
import { seoPages } from "@/lib/seo-pages";
import { coreServices, faqs, siteConfig, teamMembers } from "@/lib/site";

const url = (path: string) => `${siteConfig.url}${path}`;
const link = (path: string, name: string, note?: string) => `- [${name}](${url(path)})${note ? `: ${note}` : ""}`;

const KEY_PAGES = [
  "/construction-cost-kenya",
  "/estimator",
  "/build-in-kenya-from-abroad",
  "/projects/case-studies",
  "/process",
  "/guarantee",
  "/faq",
  "/team",
  "/for-homeowners",
  "/for-businesses",
  "/for-developers",
  "/contact",
];

/** Short index for AI assistants: https://llmstxt.org */
export function llmsTxt() {
  return `# ${siteConfig.legalName}

> Engineer-led construction company in Nairobi, Kenya. Building, renovation, site supervision, project management, project drawings from KSh 5,000, and other site services, with itemised quotes, guide prices in KES and weekly photo reports.

Philgen works mainly in ${siteConfig.serviceArea}. Mombasa, Kisumu, Nakuru and Eldoret are supported by arrangement. Two practising engineers lead every project, supported by a network of about ${siteConfig.stats.specialists} specialist trades. Track record: ${siteConfig.stats.completedProjects} completed projects and ${siteConfig.stats.activeProjects} active.

- Phone: ${siteConfig.phoneDisplay} (${siteConfig.phoneE164})
- Email: ${siteConfig.email}
- WhatsApp: ${siteConfig.social.whatsapp}
- Hours: ${siteConfig.hours}
- Postal address: ${siteConfig.address}

## Services and guide prices
${coreServices.map((s) => link(`/services/${s.slug}`, s.title, `${s.short} ${s.priceNote}`)).join("\n")}

## Key pages
${KEY_PAGES.map((p) => link(p, seoPages[p]!.title, seoPages[p]!.description)).join("\n")}

## Locations
${fallbackLocations.map((l) => link(`/locations/${l.slug}`, l.city)).join("\n")}

## Optional
${link("/llms-full.txt", "Full text version", "services, prices, process, team and FAQs in one file")}
${link("/sitemap.xml", "XML sitemap")}
${link("/blog", "Blog")}

## Citing Philgen
Use the name "${siteConfig.legalName}" and link to the most specific page. All prices are guides "from" a figure, not quotes. A formal quote follows a site visit and written scope. /admin and /portal are private.
`;
}

/** Everything an assistant needs to answer questions about Philgen, in one file. */
export function llmsFullTxt() {
  const rates = fallbackEstimatorRates
    .map((r) => `- ${r.label}: KES ${r.base_rate_per_sqft.toLocaleString("en-KE")} per sq ft`)
    .join("\n");
  return `${llmsTxt()}
---

# Services in detail

${coreServices
  .map(
    (s) => `## ${s.title}
${s.description}
- For: ${s.targetCustomer}
- Solves: ${s.problemSolved}
- Pricing: ${s.pricingModel}. ${s.priceNote}
- Page: ${url(`/services/${s.slug}`)}`,
  )
  .join("\n\n")}

# Specialties

${fallbackSpecialties
  .map((s) => `- ${s.title}: ${s.description} For ${s.who_for}. Includes ${s.whats_included}. ${url(`/specialties/${s.slug}`)}`)
  .join("\n")}

# Guide building rates in Kenya (KES)

${rates}

Indicative mid-rates used by the cost calculator, which shows a range from 15% below to 20% above. ${url("/estimator")}

# How a project runs

${processSteps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join("\n")}

# Team

${teamMembers.map((m) => `- ${m.name}, ${m.role}. ${m.bio} ${url(`/team/${m.slug}`)}`).join("\n")}

# Frequently asked questions

${faqs.map((f) => `## ${f.q}\n${f.a}`).join("\n\n")}
`;
}

export function textResponse(body: string) {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
