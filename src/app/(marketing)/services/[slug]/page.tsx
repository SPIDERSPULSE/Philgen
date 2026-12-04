import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/marketing/page-header";
import { ConvertSection } from "@/components/marketing/convert-sections";
import { ServiceInquiryForm } from "@/components/marketing/service-inquiry-form";
import {
  SERVICE_SLUG_REDIRECTS,
  servicePath,
} from "@/lib/service-urls";
import { coreServices, getServiceBySlug, siteConfig } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return coreServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const core = getServiceBySlug(slug);
  if (core) {
    return {
      title: `${core.title} in Nairobi`,
      description: `${core.description} ${core.priceNote}`,
      alternates: { canonical: servicePath(core.slug) },
      openGraph: {
        title: `${core.title} · ${siteConfig.name}`,
        description: core.short,
        images: [core.image],
      },
    };
  }
  try {
    const { data } = await (await createClient())
      .from("philgen_services")
      .select("title, description")
      .eq("slug", slug)
      .maybeSingle();
    if (data?.title) {
      return { title: data.title, description: data.description ?? undefined };
    }
  } catch {
    /* DB optional */
  }
  return { title: "Service" };
}

function deliverablesFor(title: string, description: string): string[] {
  return [
    `Scoped ${title.toLowerCase()} plan aligned to your site`,
    description.length > 120 ? description.slice(0, 120).trim() + "…" : description,
    "Written guide pricing before you commit",
    "Named Philgen contact for questions and site updates",
    "Clear next step after the first consultation",
  ];
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;

  const legacy = SERVICE_SLUG_REDIRECTS[slug];
  if (legacy) {
    redirect(servicePath(legacy));
  }

  const core = getServiceBySlug(slug);

  let service = core
    ? {
        slug: core.slug,
        title: core.title,
        short: core.short,
        description: core.description,
        target_customer: core.targetCustomer,
        problem_solved: core.problemSolved,
        pricing_model: core.pricingModel,
        price_note: core.priceNote,
        image: core.image,
      }
    : null;

  if (!service) {
    try {
      const { data } = await (await createClient())
        .from("philgen_services")
        .select("*")
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();
      if (data) {
        service = {
          slug,
          title: data.title,
          short: data.description?.slice(0, 120) ?? "",
          description: data.description,
          target_customer: data.target_customer,
          problem_solved: data.problem_solved,
          pricing_model: data.pricing_model,
          price_note: data.pricing_model,
          image: "/img/service-1.jpg",
        };
      }
    } catch {
      /* ignore */
    }
  }

  if (!service) notFound();

  const path = servicePath(service.slug);
  const deliverables = deliverablesFor(service.title, service.description);
  const related = coreServices
    .filter((s) => s.slug !== service!.slug)
    .slice(0, 3);

  const faqs = [
    {
      q: `What does ${service.title} typically include?`,
      a: service.description,
    },
    {
      q: "Who is this service for?",
      a: service.target_customer,
    },
    {
      q: "How fast do you respond?",
      a: siteConfig.responseTime,
    },
    {
      q: "How is pricing set?",
      a: `${service.pricing_model}. Guide: ${service.price_note}. Final quotes follow a site visit and written scope.`,
    },
  ];

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: `${siteConfig.url}${path}`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      name: siteConfig.legalName,
      telephone: siteConfig.phone,
      email: siteConfig.email,
    },
    areaServed: "Kenya",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <PageHeader title={service.title} crumb="Service" />

      {/* 1 — Promise */}
      <ConvertSection id="promise" className="philgen-service-hero" align="left">
        <div className="row align-items-center">
          <div className="col-lg-5 mb-4 mb-lg-0">
            <div className="about-img philgen-service-hero__media">
              <Image
                src={service.image}
                alt={`${service.title} — Philgen construction service in Nairobi`}
                width={800}
                height={600}
                className="philgen-service-hero__img"
                priority
              />
            </div>
          </div>
          <div className="col-lg-7">
            <span className="philgen-convert__path">{path}</span>
            <div className="section-header text-left" style={{ marginBottom: 12 }}>
              <p>Service</p>
              <h2 id="heading-promise">{service.title}</h2>
            </div>
            <p>
              <strong>{service.short}</strong>
            </p>
            <p>{service.description}</p>
            <p
              style={{
                background: "#030f27",
                color: "#fdbe33",
                padding: "12px 16px",
                fontWeight: 600,
              }}
            >
              Guide pricing: {service.price_note}
            </p>
            <p className="philgen-service-trust">
              Transparent process · {siteConfig.responseTime}
            </p>
            <div className="philgen-service-cta-row">
              <Link
                className="btn"
                href={`/contact?service=${encodeURIComponent(service.slug)}`}
              >
                Get a Free Consultation
              </Link>
              <Link
                className="btn philgen-btn-secondary"
                href={`/contact?service=${encodeURIComponent(service.slug)}&intent=quote`}
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </ConvertSection>

      {/* 2 — Fit */}
      <ConvertSection id="fit" eyebrow="Fit" title="Who this is for">
        <div className="row">
          <div className="col-md-6">
            <div className="philgen-convert__card">
              <h3>Ideal clients</h3>
              <p>{service.target_customer}</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="philgen-convert__card">
              <h3>Problem we solve</h3>
              <p>{service.problem_solved}</p>
            </div>
          </div>
        </div>
      </ConvertSection>

      {/* 3 — Delivery */}
      <ConvertSection
        id="delivery"
        eyebrow="Delivery"
        title="What you get"
      >
        <div className="row">
          <div className="col-lg-7 mb-4">
            <ul className="philgen-convert__list">
              {deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Pricing model: <strong>{service.pricing_model}</strong>
            </p>
            <Link className="btn" href="/process">
              See how we work
            </Link>
          </div>
          <div className="col-lg-5 mb-4">
            <div className="philgen-convert__card" style={{ background: "#030f27", color: "#ddd", borderColor: "#030f27" }}>
              <h3 style={{ color: "#fdbe33" }}>Related paths</h3>
              <ul className="philgen-convert__list">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link href={servicePath(s.slug)} style={{ color: "#fff" }}>
                      {s.title}
                    </Link>{" "}
                    <code style={{ color: "#fdbe33", background: "transparent" }}>
                      /services/{s.slug}
                    </code>
                  </li>
                ))}
              </ul>
              <Link href="/services" style={{ color: "#fdbe33" }}>
                All services →
              </Link>
            </div>
          </div>
        </div>
      </ConvertSection>

      {/* 4 — Proof */}
      <ConvertSection id="proof" eyebrow="Proof & pricing" title={`${service.title} FAQ`}>
        <div className="row justify-content-center mb-4">
          <div className="col-lg-8">
            <p className="text-center philgen-convert__price" style={{ fontSize: "1.15rem" }}>
              {service.price_note}
            </p>
            {faqs.map((f) => (
              <div key={f.q} className="philgen-service-faq philgen-convert__card">
                <h3>{f.q}</h3>
                <p className="mb-0">{f.a}</p>
              </div>
            ))}
            <p className="text-center">
              <Link href="/portfolio">View portfolio examples →</Link>
            </p>
          </div>
        </div>
      </ConvertSection>

      {/* 5 — Close */}
      <ConvertSection id="close" eyebrow="Start here" title={`Request ${service.title}`}>
        <div className="row align-items-start">
          <div className="col-lg-5 mb-4">
            <p className="philgen-convert__lead" style={{ marginLeft: 0, color: "#fff" }}>
              Share your site location and scope. We reply with a clear next
              step — usually within 24 hours.
            </p>
            <div className="philgen-convert__cta-row" style={{ justifyContent: "flex-start" }}>
              <Link
                className="btn"
                href={`/contact?service=${encodeURIComponent(service.slug)}`}
              >
                Contact Philgen
              </Link>
              <Link className="btn philgen-btn-secondary" href="/estimator">
                Cost estimator
              </Link>
            </div>
          </div>
          <div className="col-lg-7 mb-4">
            <ServiceInquiryForm
              serviceSlug={service.slug}
              serviceTitle={service.title}
            />
          </div>
        </div>
      </ConvertSection>
    </>
  );
}
