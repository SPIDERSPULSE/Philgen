import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { CookieChoicesButton } from "@/components/marketing/cookie-choices-button";
import { PageHeader } from "@/components/marketing/page-header";
import { siteConfig } from "@/lib/site";

export const metadata = pageMeta("/cookies");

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
          <h3 style={{ color: "#0c0c0d" }}>What we use</h3>
          <p>
            Essential: session cookies for client portal login, and a note of
            your cookie choice. With your permission only: Google and Meta tags
            that measure visits and our adverts, a first-party count of pages
            visited so we can see what people actually use, and a note of which
            advert brought you here, kept for 30 days. We do not sell browsing data.
          </p>
          <h3 style={{ color: "#0c0c0d" }}>Your choices</h3>
          <p>
            Choose Accept or Reject when the banner appears, and change your mind
            here at any time. Portal features need essential cookies to keep you
            signed in.
          </p>
          <p>
            <CookieChoicesButton />
          </p>
          <h3 style={{ color: "#0c0c0d" }}>Kenya DPA &amp; consent</h3>
          <p>
            Under Kenya&apos;s Data Protection Act, 2019, essential cookies support
            security and signed-in sessions. Non-essential cookies (for example
            analytics) stay off until you press Accept in the cookie banner. You may withdraw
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