import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { processSteps } from "@/lib/marketing-content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Process",
  description: "How Philgen consults, plans, builds, and hands over projects.",
};

const outcomes = [
  {
    title: "Budget visibility",
    body: "Guide pricing early, then written scope before major spend.",
  },
  {
    title: "Site accountability",
    body: "Named contact, progress photos, and issues flagged while they are still cheap to fix.",
  },
  {
    title: "Predictable handover",
    body: "Snag list, practical completion checks, and clear close-out.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHeader title="Our Process" crumb="Process" />

      {/* 1 — Promise */}
      <ConvertSection
        id="promise"
        eyebrow="Method"
        title="Predictable delivery, clear communication"
      >
        <p className="philgen-convert__lead text-center">
          Five stages from first call to practical completion — so you always
          know what happens next.
        </p>
        <div className="philgen-convert__cta-row">
          <Link className="btn" href="/contact">
            Book consultation
          </Link>
          <Link className="btn philgen-btn-secondary" href="/services">
            Browse services
          </Link>
        </div>
      </ConvertSection>

      {/* 2 — Fit */}
      <ConvertSection id="fit" eyebrow="Fit" title="This process works when…">
        <div className="row">
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <h3>You need one accountable lead</h3>
              <p>Not a revolving door of trades with no single owner of the programme.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <h3>You cannot live on site</h3>
              <p>Remote owners and busy clients get structured updates instead of radio silence.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="philgen-convert__card">
              <h3>You want written scope</h3>
              <p>Quotes follow a visit and a clear package — not a handshake estimate.</p>
            </div>
          </div>
        </div>
      </ConvertSection>

      {/* 3 — Delivery */}
      <ConvertSection id="delivery" eyebrow="Stages" title="How we work">
        <div className="row">
          {processSteps.map((step, i) => (
            <div className="col-md-4" key={step.title}>
              <div className="philgen-convert__card">
                <span style={{ color: "#fdbe33", fontWeight: 700 }}>
                  0{i + 1}
                </span>
                <h3>{step.title}</h3>
                <p className="mb-0">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </ConvertSection>

      {/* 4 — Proof */}
      <ConvertSection id="proof" eyebrow="Outcomes" title="What you should expect">
        <div className="row">
          {outcomes.map((item) => (
            <div className="col-md-4" key={item.title}>
              <div className="philgen-convert__card">
                <h3>{item.title}</h3>
                <p className="mb-0">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-3 mb-0">
          {siteConfig.responseTime} ·{" "}
          <Link href="/guarantee">Read our guarantee</Link>
        </p>
      </ConvertSection>

      {/* 5 — Close */}
      <ConvertCloseCta
        title="Ready to start stage one?"
        body="Book a consultation — we will confirm fit, scope, and the right service path."
        primaryHref="/contact"
        primaryLabel="Book consultation"
        secondaryHref="/guarantee"
        secondaryLabel="Our guarantee"
      />
    </>
  );
}
