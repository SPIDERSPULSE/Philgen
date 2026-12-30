import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { ServicesAccordion } from "@/components/marketing/services-accordion";
import { coreServices, siteConfig, type PhilgenService } from "@/lib/site";
import { servicePath } from "@/lib/service-urls";

export const metadata: Metadata = {
  title: "Services",
  description:
    "PhilGen construction services with clear URLs and guide pricing — consultation, supervision, project management, construction, design, finishing, civil, MEP, and more.",
  alternates: { canonical: "/services" },
};

function ServiceCard({ service, white = false }: { service: PhilgenService; white?: boolean }) {
  return (
    <Link
      href={servicePath(service.slug)}
      className={`pg-card${white ? " pg-card--white" : ""}`}
    >
      <div className="pg-card__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={service.image} alt={service.title} loading="lazy" />
      </div>
      <div className="pg-card__body">
        <h3>{service.title}</h3>
        <p>{service.short}</p>
        <p className="philgen-convert__price">{service.priceNote}</p>
        <span className="pg-more">
          View service <i className="fas fa-arrow-right" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export default function ServicesPage() {
  const featured = coreServices.filter((s) => s.isCore);
  const more = coreServices.filter((s) => !s.isCore);

  return (
    <>
      <PageHeader title="Our Services" crumb="Services" />

      <ConvertSection id="promise" title="Construction services with clear scope and pricing">
        <p className="philgen-convert__lead text-center">
          From first consultation to handover — pick a service path below. Every page shows who it
          is for, what is included, guide pricing in KES, and how to request a quote.{" "}
          {siteConfig.responseTime}
        </p>
        <div className="philgen-convert__cta-row">
          <Link className="btn" href="/contact">
            Get a free consultation
          </Link>
          <Link className="btn philgen-btn-secondary" href="/estimator">
            Estimate cost
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" title="Find the right service path">
        <ServicesAccordion />
      </ConvertSection>

      <ConvertSection id="delivery" title="Consultation · Supervision · Project management">
        <div className="pg-grid pg-grid--3">
          {featured.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </ConvertSection>

      <ConvertSection id="proof" title="Design · build · finishing · civil · MEP">
        <div className="pg-grid pg-grid--3">
          {more.map((service) => (
            <ServiceCard key={service.slug} service={service} white />
          ))}
        </div>
        <p className="text-center mt-4 mb-0">
          Prefer a walkthrough? See <Link href="/process">our process</Link> or{" "}
          <Link href="/portfolio">portfolio</Link>.
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Not sure which service you need?"
        body="Describe the site and goal — we will map you to the right package and a clear next step."
        primaryHref="/contact"
        primaryLabel="Talk to Philgen"
        secondaryHref="/process"
        secondaryLabel="See our process"
      />
    </>
  );
}
