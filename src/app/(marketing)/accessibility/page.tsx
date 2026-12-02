import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader title="Accessibility" crumb="Legal" />
      <AboveFoldCta
        title="Accessible by intent"
        body="We aim for readable contrast, keyboard-friendly navigation, and clear structure."
        primaryHref="/contact"
        primaryLabel="Report an issue"
      />
      <div className="about">
        <div className="container about-text">
          <p>
            {siteConfig.legalName} is working toward WCAG 2.1 AA alignment on
            public marketing pages. Known gaps are tracked and fixed as we ship
            updates.
          </p>
          <h3 style={{ color: "#030f27" }}>Request assistance</h3>
          <p>
            If you cannot access content, call {siteConfig.phoneDisplay} or email{" "}
            <Link href={`mailto:${siteConfig.email}`}>{siteConfig.email}</Link> with
            the page URL and issue description.
          </p>
        </div>
      </div>
    </>
  );
}