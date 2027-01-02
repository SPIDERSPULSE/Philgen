import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/marketing/page-header";
import { siteConfig } from "@/lib/site";

export const metadata = pageMeta("/privacy");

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
            <h3 style={{ color: "#0c0c0d" }}>Beryl, our AI assistant</h3>
            <p>
              Messages you type to Beryl are sent to our AI provider, Groq, to
              write the reply. We save each chat so our team can follow up and
              improve the service. Only authorised Philgen staff can read saved
              chats, and we delete them after 12 months. If you ask Beryl to send
              an enquiry or a booking request, the details you confirm are saved
              in the same way as our contact form. Please do not share passwords,
              ID numbers or payment details in the chat. To have a chat deleted
              sooner, email us with the date and time you wrote to Beryl. When our
              staff ask Beryl for updates, names and project details from our
              records may also be sent to Groq to write the answer.
            </p>
            <h3 style={{ color: "#0c0c0d" }}>Kenya Data Protection Act</h3>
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
              Non-essential cookies are used only with consent. After you accept,
              we also keep a first-party count of pages visited so staff can see
              which pages people actually use. See our{" "}
              <a href="/cookies">Cookie Policy</a> for details.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
