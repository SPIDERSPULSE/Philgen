import Link from "next/link";
import { ConvertCloseCta, ConvertSection } from "@/components/marketing/convert-sections";
import { PageHeader } from "@/components/marketing/page-header";
import { JsonLd, faqJsonLd } from "@/components/seo/json-ld";
import { processSteps } from "@/lib/marketing-content";
import { siteReportFeatures } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";
import { getServiceBySlug, siteConfig } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

export const metadata = pageMeta("/build-in-kenya-from-abroad");

const supervision = getServiceBySlug("supervision")!;

const faqs = [
  {
    q: "Can I build a house in Kenya while living abroad?",
    a: "Yes. You need a written scope, one accountable person on the ground, and payments tied to progress you can see. Philgen supervises the site for you and sends weekly reports with photos.",
  },
  {
    q: "What does site supervision cost?",
    a: `${supervision.priceNote}. The team confirms the price once they know the location and stage of your project.`,
  },
  {
    q: "How do I avoid losing money on a build I can't visit?",
    a: "Avoid large advances without milestones. Pay for visible progress, agree how changes are priced before they happen, and put each change in writing. Keep photos, delivery notes and weekly reports.",
  },
  {
    q: "Can you supervise a contractor I already hired?",
    a: "Yes. Site supervision can run alongside your own contractor. We check quality and progress and report to you.",
  },
];

export default function BuildFromAbroadPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHeader title="Build in Kenya from Abroad" crumb="Building from abroad" />

      <ConvertSection id="promise" title="Know what is happening on your site every week">
        <p className="philgen-convert__lead text-center">
          If you live in the UK, US, Canada, the Gulf, Europe or Australia, you need someone in
          Kenya who works for you. We check the site, send dated photo reports and flag problems
          early, with options.
        </p>
        <div className="philgen-convert__cta-row">
          <Link className="btn" href="/contact?intent=quote&service=supervision">
            Ask about supervision
          </Link>
          <a
            className="btn philgen-btn-secondary"
            href={whatsappHref("Hi Philgen, I live abroad and I am building in Kenya.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp us
          </a>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" title="What you get in each report">
        <div className="row">
          {siteReportFeatures.map((f) => (
            <div className="col-md-6 mb-4" key={f.title}>
              <div className="philgen-convert__card">
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" title="How it works from another country">
        <ol className="pg-answers">
          {processSteps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="text-center mb-0">
          The office is open {siteConfig.hours} (Nairobi, GMT+3).{" "}
          {siteConfig.responseTime}
        </p>
      </ConvertSection>

      <ConvertSection id="proof" title="Questions from clients abroad">
        <div className="pg-answers">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
        <p className="text-center mb-0">
          <Link href="/projects/case-studies">Case studies</Link> ·{" "}
          <Link href="/construction-cost-kenya">Cost of building in Kenya</Link> ·{" "}
          <Link href="/toolkit/planning-checklist">Planning checklist</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Tell us about your plot"
        body="Share the county, what you want to build and how far you have got. We reply with clear next steps."
        primaryLabel="Get a free quote"
      />
    </>
  );
}
