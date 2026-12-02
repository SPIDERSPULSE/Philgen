import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/marketing/page-header";
import { ServiceInquiryForm } from "@/components/marketing/service-inquiry-form";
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
      alternates: { canonical: `/services/${slug}` },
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

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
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

  const faqs = [
    {
      q: `What does ${service.title} typically include?`,
      a: service.description,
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

      <div className="about philgen-service-hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5">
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
              <div className="section-header text-left">
                <p>Service Detail</p>
                <h2>{service.title}</h2>
              </div>
              <div className="about-text">
                <p>
                  <strong>{service.short || service.description.slice(0, 160)}</strong>
                </p>
                <p>{service.description}</p>
                <p>
                  <strong>Who it is for:</strong> {service.target_customer}
                </p>
                <p>
                  <strong>Problem solved:</strong> {service.problem_solved}
                </p>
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
          </div>
        </div>
      </div>

      <div className="service" style={{ paddingTop: 40 }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-7 mb-4">
              <div className="section-header text-left">
                <p>Related work</p>
                <h2>See our projects</h2>
              </div>
              <p>
                Completed work spans builds, renovations, maintenance, and
                drainage across Greater Nairobi. Browse the portfolio for
                examples, then tell us about your site.
              </p>
              <Link className="btn" href="/portfolio">
                View portfolio
              </Link>
            </div>
            <div className="col-lg-5 mb-4">
              <ServiceInquiryForm
                serviceSlug={service.slug}
                serviceTitle={service.title}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="faqs" style={{ paddingBottom: 60 }}>
        <div className="container">
          <div className="section-header text-center">
            <p>FAQ</p>
            <h2>{service.title} questions</h2>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              {faqs.map((f) => (
                <div key={f.q} className="philgen-service-faq">
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
