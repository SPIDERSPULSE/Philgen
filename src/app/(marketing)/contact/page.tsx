import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { ContactFormSection, ContactIntro } from "@/components/marketing/contact-intent";
import { siteConfig } from "@/lib/site";

export const metadata = pageMeta("/contact");

const telHref = `tel:${siteConfig.phone.replace(/[\s-]/g, "")}`;

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact Us" />

      <ContactIntro telHref={telHref} />

      <ConvertSection id="fit" eyebrow="Reach us" title="When to contact">
        <ul className="philgen-convert__list">
          <li>New builds, renovations, or supervision enquiries</li>
          <li>Feasibility and costing before you commit</li>
          <li>Active site questions for existing clients</li>
        </ul>
      </ConvertSection>

      <ContactFormSection
        details={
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
        }
      />

      <ConvertSection id="proof" eyebrow="Services" title="Popular starting points">
        <p className="text-center mb-0">
          <Link href="/services/consultation">Consultation</Link> ·{" "}
          <Link href="/services/drawings">Project drawings</Link> ·{" "}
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
