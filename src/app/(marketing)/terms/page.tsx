import type { Metadata } from "next";
import { PageHeader } from "@/components/marketing/page-header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms of Service" />
      <div className="about">
        <div className="container">
          <div className="about-text">
            <p>
              Use of the {siteConfig.name} website constitutes acceptance of
              these terms. Quotes, timelines, and project scopes are confirmed
              in writing before work begins. We only accept engagements we are
              qualified to deliver.
            </p>
            <h3 style={{ color: "#030f27" }}>Privacy and Kenya DPA</h3>
            <p>
              How we collect and use personal data is described in our{" "}
              <a href="/privacy">Privacy Policy</a>. Processing follows Kenya&apos;s
              Data Protection Act, 2019, with lawful bases such as consent,
              contract performance, and legitimate interests. You may exercise
              ODPC rights (access, correction, deletion, and related requests)
              as set out there. Cookie use is covered in our{" "}
              <a href="/cookies">Cookie Policy</a>.
            </p>
            <p>Questions: {siteConfig.email}.</p>
          </div>
        </div>
      </div>
    </>
  );
}
