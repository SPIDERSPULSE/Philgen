import type { Metadata } from "next";
import { PageHeader } from "@/components/marketing/page-header";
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
      <div className="about">
        <div className="container">
          <div className="philgen-empty-state">
            <h3>We&apos;ll be right back</h3>
            <p>
              Scheduled maintenance is in progress. Call {siteConfig.phoneDisplay}{" "}
              or email {siteConfig.email} for urgent site matters.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}