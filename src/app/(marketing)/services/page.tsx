import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { coreServices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "PhilGen construction, design, supervision, and project management services with clear guide pricing.",
};

export default function ServicesPage() {
  const featured = coreServices.filter((s) => s.isCore);
  const more = coreServices.filter((s) => !s.isCore);

  return (
    <>
      <PageHeader title="Our Services" />

      <div className="service">
        <div className="container">
          <div className="section-header text-center">
            <p>Our Services</p>
            <h2>We Provide Services</h2>
          </div>
          <div className="row">
            {coreServices.map((service) => (
              <div className="col-lg-4 col-md-6" key={service.slug}>
                <div className="service-item">
                  <div className="service-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={service.image} alt={service.title} />
                    <div className="service-overlay">
                      <p>{service.description}</p>
                    </div>
                  </div>
                  <div className="service-text">
                    <h3>{service.title}</h3>
                    <p
                      style={{
                        fontSize: 12,
                        margin: "0 0 8px",
                        color: "#fdbe33",
                        fontWeight: 600,
                      }}
                    >
                      {service.priceNote}
                    </p>
                    <Link className="btn" href={`/services/${service.slug}`}>
                      +
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="about" style={{ background: "#fff" }}>
        <div className="container">
          <div className="section-header text-center">
            <p>Core Offerings</p>
            <h2>Consultation · Supervision · PM</h2>
          </div>
          <div className="row">
            {featured.map((service) => (
              <div className="col-md-4 mb-4" key={service.slug}>
                <div className="p-4 h-100" style={{ border: "1px solid #ddd" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.image}
                    alt={service.title}
                    style={{ width: "100%", marginBottom: 16 }}
                  />
                  <h3 style={{ fontSize: 20 }}>{service.title}</h3>
                  <p>{service.description}</p>
                  <p>
                    <strong>Pricing:</strong> {service.priceNote}
                  </p>
                  <Link className="btn" href={`/services/${service.slug}`}>
                    View details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="section-header text-center" style={{ marginTop: 40 }}>
            <p>Also available</p>
            <h2>Design · Finishing · Civil · MEP</h2>
          </div>
          <div className="row">
            {more.map((service) => (
              <div className="col-md-6 col-lg-4 mb-4" key={service.slug}>
                <div className="p-4 h-100" style={{ border: "1px solid #eee" }}>
                  <h3 style={{ fontSize: 18 }}>{service.title}</h3>
                  <p>{service.short}</p>
                  <p style={{ color: "#030f27", fontWeight: 600 }}>
                    {service.priceNote}
                  </p>
                  <Link href={`/services/${service.slug}`}>Details →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
