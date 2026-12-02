import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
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
      <AboveFoldCta
        title="Kenya-wide project support"
        body={`Home base in Juja — active in ${siteConfig.serviceArea} and growing.`}
        primaryHref="/contact"
        primaryLabel="Confirm coverage"
      />
      <div className="service">
        <div className="container">
          <div className="section-header text-center">
            <p>Cities</p>
            <h2>Where we work</h2>
          </div>
          <div className="row">
            {items.map((loc) => (
              <div className="col-md-4 mb-4" key={loc.slug}>
                <div
                  className="p-4 h-100"
                  style={{ background: "#fff", borderTop: "3px solid #fdbe33" }}
                >
                  <h3 style={{ fontSize: 20 }}>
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
        </div>
      </div>
      <div className="about" style={{ paddingBottom: 45 }}>
        <div className="container text-center">
          <p>Outside these cities? {siteConfig.responseTime}</p>
          <Link className="btn" href="/contact">
            Ask about travel
          </Link>
        </div>
      </div>
    </>
  );
}