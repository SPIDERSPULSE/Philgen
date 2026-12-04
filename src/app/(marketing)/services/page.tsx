import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { coreServices, siteConfig } from "@/lib/site";
import { servicePath } from "@/lib/service-urls";

export const metadata: Metadata = {
  title: "Services",
  description:
    "PhilGen construction services with clear URLs and guide pricing — consultation, supervision, project management, construction, design, finishing, civil, MEP, and more.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const featured = coreServices.filter((s) => s.isCore);
  const more = coreServices.filter((s) => !s.isCore);

  return (
    <>
      <PageHeader title="Our Services" crumb="Services" />

      {/* 1 — Promise */}
      <ConvertSection
        id="promise"
        eyebrow="What we deliver"
        title="Construction services with clear scope and pricing"
        align="left"
      >
        <div className="row align-items-center">
          <div className="col-lg-8">
            <p className="philgen-convert__lead" style={{ marginLeft: 0 }}>
              From first consultation to handover — pick a service path below.
              Every page shows who it is for, what is included, guide pricing in
              KES, and how to request a quote.
            </p>
            <p style={{ marginBottom: 16 }}>{siteConfig.responseTime}</p>
            <div className="philgen-convert__cta-row" style={{ justifyContent: "flex-start" }}>
              <Link className="btn" href="/contact">
                Get a free consultation
              </Link>
              <Link className="btn philgen-btn-secondary" href="/estimator">
                Estimate cost
              </Link>
            </div>
          </div>
        </div>
      </ConvertSection>

      {/* 2 — Fit / URL directory */}
      <ConvertSection
        id="fit"
        eyebrow="Clear URLs"
        title="Find the right service path"
      >
        <p className="philgen-convert__lead text-center">
          Short, readable paths — bookmark or share the one that matches your
          need.
        </p>
        <div className="table-responsive">
          <table className="philgen-url-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>URL</th>
                <th>Best for</th>
              </tr>
            </thead>
            <tbody>
              {coreServices.map((s) => (
                <tr key={s.slug}>
                  <td>
                    <Link href={servicePath(s.slug)}>{s.title}</Link>
                  </td>
                  <td>
                    <code>/services/{s.slug}</code>
                  </td>
                  <td>{s.targetCustomer.split(";")[0].trim()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ConvertSection>

      {/* 3 — Delivery / core offerings */}
      <ConvertSection
        id="delivery"
        eyebrow="Core offerings"
        title="Consultation · Supervision · Project management"
      >
        <div className="row">
          {featured.map((service) => (
            <div className="col-md-4" key={service.slug}>
              <div className="philgen-convert__card">
                <span className="philgen-convert__path">
                  /services/{service.slug}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.image}
                  alt={service.title}
                  style={{ width: "100%", marginBottom: 12 }}
                />
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <p className="philgen-convert__price">{service.priceNote}</p>
                <Link className="btn" href={servicePath(service.slug)}>
                  View {service.title}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </ConvertSection>

      {/* 4 — Proof / full catalog */}
      <ConvertSection
        id="proof"
        eyebrow="Full catalog"
        title="Design · build · finishing · civil · MEP"
      >
        <div className="row">
          {more.map((service) => (
            <div className="col-md-6 col-lg-4" key={service.slug}>
              <div className="philgen-convert__card">
                <span className="philgen-convert__path">
                  /services/{service.slug}
                </span>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <p className="philgen-convert__price">{service.priceNote}</p>
                <Link href={servicePath(service.slug)}>Open service page →</Link>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-2 mb-0">
          Prefer a walkthrough? See{" "}
          <Link href="/process">our process</Link> or{" "}
          <Link href="/portfolio">portfolio</Link>.
        </p>
      </ConvertSection>

      {/* 5 — Close */}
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
