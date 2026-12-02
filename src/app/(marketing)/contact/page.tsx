import type { Metadata } from "next";
import { PageHeader } from "@/components/marketing/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact PhilGen Constructions for a quote or consultation.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <>
      <PageHeader title="Contact Us" />

      <div className="contact">
        <div className="container">
          <div className="section-header text-center">
            <p>Get In Touch</p>
            <h2>For Any Query</h2>
          </div>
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
                    <p>{siteConfig.phoneDisplay}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="flaticon-send-mail" />
                  <div className="contact-text">
                    <h2>Email</h2>
                    <p>{siteConfig.email}</p>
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
                <ContactForm defaultService={service} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
