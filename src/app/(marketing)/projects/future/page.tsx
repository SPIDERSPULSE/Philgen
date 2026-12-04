import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { futurePipeline } from "@/lib/projects";

export function generateMetadata(): Metadata {
  return {
    title: "Future Projects",
    description:
      "Upcoming Philgen construction and supervision pipeline — reserve programme capacity for Nairobi-area builds and renovations.",
  };
}

export default function FutureProjectsPage() {
  return (
    <>
      <PageHeader title="Future Projects" crumb="Projects" />

      <ConvertSection
        id="promise"
        eyebrow="Pipeline"
        title="Pipeline slots — book before the cranes move"
      >
        <p className="philgen-convert__lead text-center">
          We publish indicative upcoming work so owners know when we have
          capacity. Secure a consultation early to hold a programme window.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Reserve consultation
          </Link>
          <Link className="btn philgen-btn-secondary" href="/estimator">
            Model your budget
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="For" title="Who should book early">
        <p className="text-center mb-0">
          Owners with fixed move-in dates, phased renovations, or multi-trade
          programmes across Nairobi and environs.
        </p>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Upcoming" title="Indicative programmes">
        <div className="row">
          {futurePipeline.map((item) => (
            <div className="col-md-4 mb-4" key={item.title}>
              <div className="philgen-convert__card h-100 p-0 overflow-hidden">
                <div style={{ height: 160, overflow: "hidden" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="p-4">
                  <h3 style={{ fontSize: 20 }}>{item.title}</h3>
                  <p className="mb-1">
                    <strong>{item.area}</strong> · {item.eta}
                  </p>
                  <p className="mb-0">{item.note}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-3" style={{ maxWidth: 720, margin: "1rem auto 0" }}>
          Pipeline entries are indicative — timelines shift when permits,
          materials, or client decisions move. We confirm committed start dates
          only after consultation, scope sign-off, and any required approvals.
        </p>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="How" title="Lock in a window">
        <p className="text-center mb-0">
          <Link href="/process">See our delivery process</Link> ·{" "}
          <Link href="/services/consultation">Consultation</Link> ·{" "}
          <Link href="/projects/current">Current projects</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta />
    </>
  );
}