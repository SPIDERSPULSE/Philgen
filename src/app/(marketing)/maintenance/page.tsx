import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Maintenance",
  description: "Philgen site maintenance",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  return (
    <>
      <PageHeader title="Maintenance" crumb="Maintenance" />

      <ConvertSection
        id="promise"
        eyebrow="Status"
        title="We'll be right back"
      >
        <p className="philgen-convert__lead text-center">
          Scheduled maintenance is in progress. Urgent site matters can still
          reach us by phone or email.
        </p>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Urgent" title="When to call">
        <div className="philgen-convert__card text-center">
          <ul className="philgen-convert__list" style={{ display: "inline-block", textAlign: "left" }}>
            <li>Active site safety or security issues</li>
            <li>Time-sensitive supervision or handover decisions</li>
            <li>Confirmed appointment day questions</li>
          </ul>
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Reach us" title="Contact while we're offline">
        <div className="row">
          <div className="col-md-6 mb-3">
            <div className="philgen-convert__card">
              <h3>Phone</h3>
              <p className="mb-0">
                <a href={`tel:${siteConfig.phoneE164}`}>{siteConfig.phoneDisplay}</a>
              </p>
            </div>
          </div>
          <div className="col-md-6 mb-3">
            <div className="philgen-convert__card">
              <h3>Email</h3>
              <p className="mb-0">
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </p>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Meanwhile" title="Useful links">
        <p className="text-center mb-0">
          <Link href="/services">Services</Link> ·{" "}
          <Link href="/process">Process</Link> ·{" "}
          <Link href="/locations">Locations</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Need help on an active project?"
        body={`Call ${siteConfig.phoneDisplay} or email ${siteConfig.email} — ${siteConfig.responseTime}.`}
        primaryHref={`tel:${siteConfig.phoneE164}`}
        primaryLabel="Call now"
        secondaryHref={`mailto:${siteConfig.email}`}
        secondaryLabel="Email"
      />
    </>
  );
}