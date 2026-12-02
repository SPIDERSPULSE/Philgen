import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank you",
  description: "Thanks for contacting Philgen.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <PageHeader title="Thank you" crumb="Thank you" />
      <div className="about">
        <div className="container">
          <div className="philgen-empty-state">
            <h3>We received your message</h3>
            <p>{siteConfig.responseTime}</p>
            <p>
              While you wait, explore our <Link href="/process">process</Link> or{" "}
              <Link href="/portfolio">recent projects</Link>.
            </p>
            <Link className="btn" href="/">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}