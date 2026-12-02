import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { EstimatorCalculator } from "@/components/marketing/estimator-calculator";
import { PageHeader } from "@/components/marketing/page-header";
import { fallbackEstimatorRates } from "@/lib/marketing-content";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Cost Estimator",
  description: "Indicative construction cost ranges for Kenyan projects.",
};

export default async function EstimatorPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("philgen_estimator_config")
    .select("project_type, base_rate_per_sqft, label")
    .eq("is_active", true)
    .order("project_type");

  const rates =
    data && data.length > 0
      ? data.map((r) => ({
          project_type: r.project_type,
          base_rate_per_sqft: Number(r.base_rate_per_sqft),
          label: r.label,
        }))
      : fallbackEstimatorRates.map((r) => ({ ...r }));

  return (
    <>
      <PageHeader title="Cost Estimator" crumb="Estimator" />
      <AboveFoldCta
        title="Ballpark your build in minutes"
        body="Indicative KES range only — unlock with email, then book a formal quote."
        primaryHref="/contact"
        primaryLabel="Get formal quote"
      />
      <EstimatorCalculator rates={rates} />
      <div className="service" style={{ paddingBottom: 45 }}>
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-3">
              <h3 style={{ color: "#030f27" }}>Not a contract price</h3>
              <p>Site conditions, finishes, and approvals change real costs.</p>
            </div>
            <div className="col-md-4 mb-3">
              <h3 style={{ color: "#030f27" }}>Typical variance</h3>
              <p>We show a low–high band around the configured mid-rate per sq ft.</p>
            </div>
            <div className="col-md-4 mb-3">
              <h3 style={{ color: "#030f27" }}>Next step</h3>
              <p>
                <Link href="/contact">Contact us</Link> for quantity surveying and
                contractor bids.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}