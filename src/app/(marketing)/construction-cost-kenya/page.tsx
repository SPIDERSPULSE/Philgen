import Link from "next/link";
import { ConvertCloseCta, ConvertSection } from "@/components/marketing/convert-sections";
import { PageHeader } from "@/components/marketing/page-header";
import { JsonLd, faqJsonLd } from "@/components/seo/json-ld";
import { fallbackEstimatorRates } from "@/lib/marketing-content";
import { pageMeta } from "@/lib/seo";
import { coreServices } from "@/lib/site";
import { createPublicClient } from "@/lib/supabase/public";

export const metadata = pageMeta("/construction-cost-kenya");

const kes = (n: number) => `KES ${Math.round(n).toLocaleString("en-KE")}`;
const SIZES = [
  { label: "Small house", sqft: 800 },
  { label: "Mid-size house", sqft: 1200 },
  { label: "Family house", sqft: 1800 },
  { label: "Large house", sqft: 2500 },
];

export default async function ConstructionCostPage() {
  const { data } = await createPublicClient()
    .from("philgen_estimator_config")
    .select("project_type, base_rate_per_sqft, label")
    .eq("is_active", true);
  const rates = (data?.length ? data : fallbackEstimatorRates).map((r) => ({
    type: r.project_type as string,
    label: r.label as string,
    rate: Number(r.base_rate_per_sqft),
  }));
  const build = rates.find((r) => r.type === "residential")?.rate ?? 4500;
  const renovation = rates.find((r) => r.type === "renovation")?.rate;
  const range = (sqft: number) => `${kes(build * sqft * 0.85)} to ${kes(build * sqft * 1.2)}`;

  const faqs = [
    {
      q: "How much does it cost to build a house in Kenya per square foot?",
      a: `Philgen's current guide rate for a residential build is ${kes(build)} per sq ft. A realistic range runs from about 15% below to 20% above that, so ${kes(build * 0.85)} to ${kes(build * 1.2)} per sq ft. A site visit and written scope confirm the price.`,
    },
    {
      q: "How much does a 1,200 sq ft house cost to build?",
      a: `At the current guide rate, about ${range(1200)}. Finishes, ground conditions and access decide where you land in that range.`,
    },
    ...(renovation
      ? [
          {
            q: "Is it cheaper to renovate than to build?",
            a: `Philgen's guide rate for renovation is ${kes(renovation)} per sq ft, against ${kes(build)} for a new build. Hidden defects in older buildings can close that gap, so inspect before you decide.`,
          },
        ]
      : []),
    {
      q: "How much should I keep aside for surprises?",
      a: "Many projects hold a contingency of 5 to 15 percent, depending on how much is still uncertain. Ground conditions, finishes, approvals, access and changes made during the build move the cost most.",
    },
  ];

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHeader title="The Cost of Building in Kenya" crumb="Cost guide" />

      <ConvertSection id="promise" title={`About ${kes(build)} per square foot`}>
        <p className="philgen-convert__lead text-center">
          That is our current guide rate for a residential build in and around Nairobi. Most homes
          fall between {kes(build * 0.85)} and {kes(build * 1.2)} per sq ft. These are guides, not
          quotes.
        </p>
        <div className="philgen-convert__cta-row">
          <Link className="btn" href="/estimator">
            Work out my cost
          </Link>
          <Link className="btn philgen-btn-secondary" href="/contact?intent=quote">
            Get a free quote
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" title="What common house sizes cost">
        <div className="pg-cost-table">
          <table>
            <thead>
              <tr>
                <th scope="col">House</th>
                <th scope="col">Floor area</th>
                <th scope="col">Guide range</th>
              </tr>
            </thead>
            <tbody>
              {SIZES.map((s) => (
                <tr key={s.sqft}>
                  <th scope="row">{s.label}</th>
                  <td>
                    {s.sqft.toLocaleString("en-KE")} sq ft ({Math.round(s.sqft / 10.7639)} m²)
                  </td>
                  <td>{range(s.sqft)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-center mt-3 mb-0">
          Floor area is the total across all floors. Each range runs from 15% below to 20% above the
          guide rate.
        </p>
      </ConvertSection>

      <ConvertSection id="delivery" title="Rates by type of work">
        <div className="pg-cost-table">
          <table>
            <thead>
              <tr>
                <th scope="col">Work</th>
                <th scope="col">Guide rate</th>
              </tr>
            </thead>
            <tbody>
              {rates.map((r) => (
                <tr key={r.type}>
                  <th scope="row">{r.label}</th>
                  <td>{kes(r.rate)} per sq ft</td>
                </tr>
              ))}
              {coreServices
                .filter((s) => s.slug !== "construction" && s.slug !== "renovation")
                .map((s) => (
                  <tr key={s.slug}>
                    <th scope="row">
                      <Link href={`/services/${s.slug}`}>{s.title}</Link>
                    </th>
                    <td>{s.priceNote}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </ConvertSection>

      <ConvertSection id="proof" title="Common questions about cost">
        <div className="pg-answers">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </ConvertSection>

      <ConvertCloseCta
        title="Get a price for your own plot"
        body="Tell us the location, size and finish you want. You get an itemised quote after a consultation or site visit."
      />
    </>
  );
}
