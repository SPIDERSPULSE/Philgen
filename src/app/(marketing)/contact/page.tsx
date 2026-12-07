import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact PhilGen Constructions for a quote or consultation.",
};

const telHref = `tel:${siteConfig.phone.replace(/[\s-]/g, "")}`;

const intentCopy: Record<
  string,
  { title: string; lead: string; formTitle: string }
> = {
  quote: {
    title: "Request a free quote",
    lead: `Share the location, scope, and timeline — ${siteConfig.responseTime}`,
    formTitle: "Project details",
  },
  "site-visit": {
    title: "Book a site visit",
    lead: `Tell us when and where — ${siteConfig.responseTime}`,
    formTitle: "Site visit details",
  },
  chat: {
    title: "Ask Philgen a question",
    lead: `Message the team — ${siteConfig.responseTime} Or WhatsApp us now for a faster reply.`,
    formTitle: "Your question",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; intent?: string }>;
}) {
  const { service, intent: rawIntent } = await searchParams;
  const intent = rawIntent?.trim().toLowerCase() || undefined;
  const copy = (intent && intentCopy[intent]) || {
    title: "For any query",
    lead: `Tell us the location, scope, and timeline — ${siteConfig.responseTime}`,
    formTitle: "Send your details",
  };

  return (
    <>
      <PageHeader title="Contact Us" />

      <ConvertSection id="promise" eyebrow="Contact" title={copy.title}>
        <p className="philgen-convert__lead text-center">{copy.lead}</p>
        <div className="philgen-convert__cta-row text-center">
          <a className="btn" href={telHref}>
            Call {siteConfig.phoneDisplay}
          </a>
          <a
            className="btn philgen-btn-secondary"
            href={whatsappHref(
              intent === "site-visit"
                ? "Hi Philgen — I’d like to book a site visit."
                : "Hi Philgen — I’d like a quote for my project.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp us
          </a>
          <Link className="btn philgen-btn-secondary" href="/estimator">
            Estimate cost
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Reach us" title="When to contact">
        <ul className="philgen-convert__list">
          <li>New builds, renovations, or supervision enquiries</li>
          <li>Feasibility and costing before you commit</li>
          <li>Active site questions for existing clients</li>
        </ul>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Form" title={copy.formTitle}>
        <div className="contact">
          <div className="row">
            <div className="col-md-6">
              <div className="contact-info">
                <div className="contact-item">
                  <i className="flaticon-address" />
                  <div className="contact-text">
                    <h2>Location</h2>
                    <p>{siteConfig.address}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="flaticon-call" />
                  <div className="contact-text">
                    <h2>Phone</h2>
                    <p>
                      <a href={telHref}>{siteConfig.phoneDisplay}</a>
                    </p>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="flaticon-send-mail" />
                  <div className="contact-text">
                    <h2>Email</h2>
                    <p>
                      <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                    </p>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="flaticon-calendar" />
                  <div className="contact-text">
                    <h2>Response time</h2>
                    <p>{siteConfig.responseTime}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="contact-form">
                <ContactForm defaultService={service} intent={intent} />
              </div>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Services" title="Popular starting points">
        <p className="text-center mb-0">
          <Link href="/services/consultation">Consultation</Link> ·{" "}
          <Link href="/services/supervision">Supervision</Link> ·{" "}
          <Link href="/faq">FAQ</Link> ·{" "}
          <Link href="/process">Process</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Prefer email?"
        body={`Write to ${siteConfig.email} with site photos or drawings attached.`}
        primaryHref={`mailto:${siteConfig.email}`}
        primaryLabel="Email us"
        secondaryHref="/estimator"
        secondaryLabel="Estimate cost"
      />
    </>
  );
}
