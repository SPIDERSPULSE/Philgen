import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { fallbackLocations, locationSlugs } from "@/lib/marketing-content";
import { siteConfig } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

type Props = { params: Promise<{ city: string }> };

export async function generateStaticParams() {
  return locationSlugs.map((city) => ({ city }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const loc = fallbackLocations.find((l) => l.slug === city);
  return {
    title: loc ? `Construction in ${loc.city}` : "Location",
    description: loc?.intro,
  };
}

export default async function LocationCityPage({ params }: Props) {
  const { city } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("philgen_locations")
    .select("*")
    .eq("slug", city)
    .eq("is_active", true)
    .maybeSingle();

  const fallback = fallbackLocations.find((l) => l.slug === city);
  const loc = data ?? fallback;
  if (!loc) notFound();

  return (
    <>
      <PageHeader title={`Philgen in ${loc.city}`} crumb={loc.city} />
      <AboveFoldCta
        title={`Construction support in ${loc.city}`}
        body={loc.intro}
        primaryHref="/contact"
        primaryLabel="Start in this city"
        secondaryHref="/estimator"
        secondaryLabel="Estimate cost"
      />
      <div className="about">
        <div className="container">
          <p>
            <strong>NAP:</strong> {loc.nap_address}
          </p>
          <p>
            National desk: {siteConfig.phoneDisplay} · {siteConfig.email}
          </p>
        </div>
      </div>
      <div className="service">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-3">
              <h3 style={{ color: "#030f27" }}>Site supervision</h3>
              <p>
                <Link href="/services/site-supervision">Oversight packages</Link>
              </p>
            </div>
            <div className="col-md-4 mb-3">
              <h3 style={{ color: "#030f27" }}>Project management</h3>
              <p>
                <Link href="/services/project-management">Programme control</Link>
              </p>
            </div>
            <div className="col-md-4 mb-3">
              <h3 style={{ color: "#030f27" }}>Consultation</h3>
              <p>
                <Link href="/services/consultation">Feasibility & costing</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="about" style={{ paddingBottom: 45 }}>
        <div className="container text-center">
          <Link className="btn" href="/locations">
            All locations
          </Link>
        </div>
      </div>
    </>
  );
}