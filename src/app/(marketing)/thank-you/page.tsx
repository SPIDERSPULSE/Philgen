import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { siteConfig } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Thank you",
  description: "Thanks for contacting Philgen.",
  robots: { index: false, follow: false },
};

const telHref = `tel:${siteConfig.phone.replace(/[\s-]/g, "")}`;

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;
  const isEstimator = from === "estimator";

  return (
    <>
      <PageHeader title="Thank you" crumb="Thank you" />
      <div className="about">
        <div className="container">
          <div className="philgen-empty-state philgen-thank-you">
            <h3>
              {isEstimator
                ? "Your estimate request is in"
                : "We received your message"}
            </h3>
            <p>{siteConfig.responseTime}</p>
            <p>
              A Philgen lead will follow up with clear next steps — scope,
              timing, and what we need from you.
            </p>
            <div className="philgen-thank-you__actions">
              <a className="btn" href={telHref}>
                Call {siteConfig.phoneDisplay}
              </a>
              <a
                className="btn philgen-btn-secondary"
                href={whatsappHref(
                  "Hi Philgen — I just sent a message on the website.",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Continue on WhatsApp
              </a>
              <Link className="btn philgen-btn-secondary" href="/projects">
                Browse projects
              </Link>
            </div>
            <p className="philgen-thank-you__links">
              While you wait: <Link href="/process">our process</Link>
              {" · "}
              <Link href="/guarantee">guarantee</Link>
              {" · "}
              <Link href="/estimator">cost estimator</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
