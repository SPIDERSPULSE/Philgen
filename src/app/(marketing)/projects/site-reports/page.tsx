import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { siteReportFeatures } from "@/lib/projects";

export function generateMetadata(): Metadata {
  return {
    title: "Weekly Site Reports",
    description:
      "Philgen weekly construction site reports — geotagged photos, plain-language summaries, and owner portal access for Nairobi projects.",
  };
}

const sampleReportSections = [
  {
    heading: "This week on site",
    bullets: [
      "Block work to window lintel level — east elevation",
      "Plumbing rough-in inspected; pressure test booked",
      "Material delivery: sand and ballast — stored off ground",
    ],
  },
  {
    heading: "Decisions needed",
    bullets: [
      "Tile sample A vs B for master bath — reply by Friday",
      "Approve revised rain-day programme (+2 days on plaster)",
    ],
  },
  {
    heading: "Photos included",
    bullets: [
      "12 progress shots with date stamp",
      "2 snag items flagged with close-up detail",
    ],
  },
] as const;

export default function SiteReportsPage() {
  return (
    <>
      <PageHeader title="Site Reports" crumb="Projects" />

      <ConvertSection
        id="promise"
        eyebrow="Site reports"
        title="See your site every week — even when you are in London or Mombasa"
      >
        <p className="philgen-convert__lead text-center">
          Owners tell us weekly photo reports are the number-one reason they trust
          remote supervision. No guessing. No surprises buried in WhatsApp
          threads.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Add supervision
          </Link>
          <Link className="btn philgen-btn-secondary" href="/estimator">
            Price supervision
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Owners" title="What you receive">
        <div className="row align-items-center">
          <div className="col-lg-5 col-md-6 mb-4 mb-lg-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/portfolio-1.jpg" alt="Weekly site report example" className="w-100" />
          </div>
          <div className="col-lg-7 col-md-6">
            <p>
              Every supervision and PM client gets a structured weekly report:
              what happened, what is scheduled next, risks, and decisions
              required. Reports are archived in the client portal so your family,
              co-investors, or board can stay aligned.
            </p>
            <p className="mb-0">
              We do not replace your contractor — we give you an independent
              record so you can manage cost, quality, and timeline with evidence.
            </p>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Report kit" title="Inside every Philgen site report">
        <div className="row">
          {siteReportFeatures.map((item) => (
            <div className="col-md-6 mb-4" key={item.title}>
              <div className="philgen-convert__card h-100">
                <h3 style={{ fontSize: 20 }}>{item.title}</h3>
                <p className="mb-0">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-3 mb-0">
          <Link className="btn" href="/services/supervision">
            Site supervision service
          </Link>
        </p>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Sample" title="Example weekly summary (redacted)">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {sampleReportSections.map((section) => (
              <div key={section.heading} className="philgen-convert__card mb-4">
                <h3 style={{ fontSize: 18 }}>{section.heading}</h3>
                <ul className="philgen-convert__list mb-0">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="text-center mb-0">
              <Link href="/contact">Request a sample report on consultation</Link>
            </p>
          </div>
        </div>
      </ConvertSection>

      <ConvertCloseCta title="Stop flying home for every inspection." />
    </>
  );
}