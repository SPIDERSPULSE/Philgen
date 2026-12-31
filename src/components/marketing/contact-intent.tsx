"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { ContactForm } from "@/components/forms/contact-form";
import { ConvertSection } from "@/components/marketing/convert-sections";
import { siteConfig } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

type Copy = { title: string; lead: string; formTitle: string };

const defaultCopy: Copy = {
  title: "For any query",
  lead: `Tell us the location, scope, and timeline — ${siteConfig.responseTime}`,
  formTitle: "Send your details",
};

const intentCopy: Record<string, Copy> = {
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

type Query = { intent?: string; service?: string };

/** Reads the address in the browser so the page itself can be cached. */
function WithQuery({ children }: { children: (query: Query) => ReactNode }) {
  const params = useSearchParams();
  return children({
    intent: params.get("intent")?.trim().toLowerCase() || undefined,
    service: params.get("service") ?? undefined,
  });
}

function fromQuery(render: (query: Query) => ReactNode) {
  return (
    <Suspense fallback={render({})}>
      <WithQuery>{render}</WithQuery>
    </Suspense>
  );
}

const copyFor = (intent?: string) => (intent && intentCopy[intent]) || defaultCopy;

export function ContactIntro({ telHref }: { telHref: string }) {
  return fromQuery(({ intent }) => (
    <ConvertSection id="promise" eyebrow="Contact" title={copyFor(intent).title}>
      <p className="philgen-convert__lead text-center">{copyFor(intent).lead}</p>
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
  ));
}

export function ContactFormSection({ details }: { details: ReactNode }) {
  return fromQuery(({ intent, service }) => (
    <ConvertSection id="delivery" eyebrow="Form" title={copyFor(intent).formTitle}>
      <div className="contact">
        <div className="row">
          <div className="col-md-6">{details}</div>
          <div className="col-md-6">
            <div className="contact-form">
              <ContactForm defaultService={service} intent={intent} />
            </div>
          </div>
        </div>
      </div>
    </ConvertSection>
  ));
}
