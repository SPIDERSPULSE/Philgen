import type { Metadata } from "next";
import Link from "next/link";
import { EstimatorCalculator } from "@/components/marketing/estimator-calculator";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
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

      <ConvertSection
        id="promise"
        eyebrow="Estimator"
        title="Ballpark your build in minutes"
      >
        <p className="philgen-convert__lead text-center">
          Indicative KES range only — unlock with email, then book a formal
          quote.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Get formal quote
          </Link>
          <Link className="btn philgen-btn-secondary" href="/services/consultation">
            Consultation
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Who" title="When to use this">
        <p className="text-center mb-0">
          Early budgeting for homeowners, developers, and businesses — before
          detailed QS or contractor bids.
        </p>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Calculator" title="Run your estimate">
        <EstimatorCalculator rates={rates} />
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Disclaimer" title="Read before you decide">
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="philgen-convert__card h-100">
              <h3>Not a contract price</h3>
              <p className="mb-0">
                Site conditions, finishes, and approvals change real costs.
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="philgen-convert__card h-100">
              <h3>Typical variance</h3>
              <p className="mb-0">
                We show a low–high band around the configured mid-rate per sq ft.
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="philgen-convert__card h-100">
              <h3>Next step</h3>
              <p className="mb-0">
                <Link href="/contact">Contact us</Link> for quantity surveying and
                contractor bids.
              </p>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertCloseCta
        title="Ready for a formal quote?"
        body="Share drawings or scope — we move from ballpark to line-item pricing."
      />
    </>
  );
}