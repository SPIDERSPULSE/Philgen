import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Cookie Policy" };

export default function CookiesPage() {
  return (
    <>
      <PageHeader title="Cookie Policy" crumb="Legal" />
      <AboveFoldCta
        title="Transparency on cookies"
        body="We use a small set of cookies for auth and site functionality."
        primaryHref="/privacy"
        primaryLabel="Privacy policy"
      />
      <div className="about">
        <div className="container about-text">
          <h3 style={{ color: "#030f27" }}>What we use</h3>
          <p>
            Session cookies for client portal login (Supabase auth). Analytics may
            be added later with consent — we do not sell browsing data.
          </p>
          <h3 style={{ color: "#030f27" }}>Your choices</h3>
          <p>
            You can clear cookies in your browser settings. Portal features require
            essential cookies to stay signed in.
          </p>
          <h3 style={{ color: "#030f27" }}>Kenya DPA &amp; consent</h3>
          <p>
            Under Kenya&apos;s Data Protection Act, 2019, essential cookies support
            security and signed-in sessions. Non-essential cookies (for example
            analytics) are not pre-ticked and require your consent via Accept /
            Reject / Preferences when a consent banner is shown. You may withdraw
            consent later and exercise ODPC rights (access, correction, deletion,
            and related requests) as described in our{" "}
            <Link href="/privacy">Privacy Policy</Link>.
          </p>
          <p>
            Questions? Email <Link href={`mailto:${siteConfig.email}`}>{siteConfig.email}</Link>
          </p>
        </div>
      </div>
    </>
  );
}