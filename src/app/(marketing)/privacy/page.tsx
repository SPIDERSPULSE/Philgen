import type { Metadata } from "next";
import { PageHeader } from "@/components/marketing/page-header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" />
      <div className="about">
        <div className="container">
          <div className="about-text">
            <p>
              {siteConfig.legalName} collects contact details you submit through
              our forms to respond to inquiries and deliver services. We do not
              sell your personal information. Data is stored securely and
              accessed only by authorized Philgen staff.
            </p>
            <h3 style={{ color: "#030f27" }}>Kenya Data Protection Act</h3>
            <p>
              We process personal data under Kenya&apos;s Data Protection Act,
              2019. Lawful bases typically include your consent (forms, cookies
              preferences), performance of a contract or steps you request
              (quotes, project delivery), and our legitimate interests in
              operating and securing this site—balanced against your rights.
            </p>
            <p>
              You may request access, correction, deletion, restriction, or
              objection to processing of your personal data, and you may lodge a
              complaint with the Office of the Data Protection Commissioner
              (ODPC). For privacy requests, email {siteConfig.email}.
            </p>
            <p>
              Non-essential cookies are used only with consent. See our{" "}
              <a href="/cookies">Cookie Policy</a> for details.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
