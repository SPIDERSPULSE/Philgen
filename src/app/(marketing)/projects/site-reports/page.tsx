import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { ProjectsCtaBand } from "@/components/marketing/projects-cta-band";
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
      <AboveFoldCta
        title="See your site every week — even when you are in London or Mombasa"
        body="Owners tell us weekly photo reports are the number-one reason they trust remote supervision. No guessing. No surprises buried in WhatsApp threads."
        primaryHref="/contact"
        primaryLabel="Add supervision"
        secondaryHref="/estimator"
        secondaryLabel="Price supervision"
      />

      <div className="about wow fadeInUp">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5 col-md-6 mb-4 mb-lg-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/portfolio-1.jpg" alt="Weekly site report example" className="w-100" />
            </div>
            <div className="col-lg-7 col-md-6">
              <div className="section-header text-left">
                <p>Transparency</p>
                <h2>What owners receive</h2>
              </div>
              <div className="about-text">
                <p>
                  Every supervision and PM client gets a structured weekly report: what happened,
                  what is scheduled next, risks, and decisions required. Reports are archived in
                  the client portal so your family, co-investors, or board can stay aligned.
                </p>
                <p>
                  We do not replace your contractor — we give you an independent record so you can
                  manage cost, quality, and timeline with evidence.
                </p>
                <Link className="btn" href="/services/site-supervision">
                  Site supervision service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="service">
        <div className="container">
          <div className="section-header text-center">
            <p>Report kit</p>
            <h2>Inside every Philgen site report</h2>
          </div>
          <div className="row">
            {siteReportFeatures.map((item) => (
              <div className="col-md-6 mb-4" key={item.title}>
                <div
                  className="p-4 h-100"
                  style={{ background: "#fff", borderTop: "3px solid #fdbe33" }}
                >
                  <h3 style={{ fontSize: 20, color: "#030f27" }}>{item.title}</h3>
                  <p className="mb-0">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="blog" style={{ paddingTop: 45 }}>
        <div className="container">
          <div className="section-header text-center">
            <p>Sample structure</p>
            <h2>Example weekly summary (redacted)</h2>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              {sampleReportSections.map((section) => (
                <div
                  key={section.heading}
                  className="mb-4 p-4"
                  style={{ background: "#f8f9fa", borderLeft: "4px solid #030f27" }}
                >
                  <h3 style={{ fontSize: 18 }}>{section.heading}</h3>
                  <ul className="mb-0">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="text-center">
                <Link href="/contact">Request a sample report on consultation</Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      <ProjectsCtaBand headline="Stop flying home for every inspection." />
    </>
  );
}