import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { fallbackLocations } from "@/lib/marketing-content";
import { siteConfig } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Locations",
  description: `Philgen construction services across ${siteConfig.serviceArea}.`,
};

export default async function LocationsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("philgen_locations")
    .select("slug, city, intro, nap_address")
    .eq("is_active", true)
    .order("city");

  const items = data && data.length > 0 ? data : fallbackLocations;

  return (
    <>
      <PageHeader title="Locations" crumb="Locations" />

      <ConvertSection
        id="promise"
        eyebrow="Locations"
        title="Kenya-wide project support"
      >
        <p className="philgen-convert__lead text-center">
          Home base in Juja — active in {siteConfig.serviceArea} and growing.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Confirm coverage
          </Link>
          <Link className="btn philgen-btn-secondary" href="/estimator">
            Estimate cost
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Cities" title="Where we work">
        <div className="row">
          {items.map((loc) => (
            <div className="col-md-4 mb-4" key={loc.slug}>
              <div className="philgen-convert__card h-100">
                <h3>
                  <Link href={`/locations/${loc.slug}`}>{loc.city}</Link>
                </h3>
                <p className="mb-1">{loc.intro}</p>
                <p className="mb-0" style={{ fontSize: 13 }}>
                  <i className="fa fa-map-marker-alt" /> {loc.nap_address}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Services" title="Available in every city">
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="philgen-convert__card">
              <span className="philgen-convert__path">/services/supervision</span>
              <h3>Supervision</h3>
              <p className="mb-0">
                <Link href="/services/supervision">Open →</Link>
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="philgen-convert__card">
              <span className="philgen-convert__path">/services/project-management</span>
              <h3>Project management</h3>
              <p className="mb-0">
                <Link href="/services/project-management">Open →</Link>
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="philgen-convert__card">
              <span className="philgen-convert__path">/services/consultation</span>
              <h3>Consultation</h3>
              <p className="mb-0">
                <Link href="/services/consultation">Open →</Link>
              </p>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Travel" title="Outside these cities?">
        <p className="philgen-convert__lead text-center mb-0">
          {siteConfig.responseTime}
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Ask about travel to your site"
        body="Share the county or town — we confirm whether supervision or PM is practical."
        secondaryHref="/locations"
        secondaryLabel="Browse cities"
      />
    </>
  );
}