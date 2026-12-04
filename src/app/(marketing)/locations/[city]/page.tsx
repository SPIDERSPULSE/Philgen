import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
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

      <ConvertSection
        id="promise"
        eyebrow={loc.city}
        title={`Construction support in ${loc.city}`}
      >
        <p className="philgen-convert__lead text-center">{loc.intro}</p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Start in this city
          </Link>
          <Link className="btn philgen-btn-secondary" href="/estimator">
            Estimate cost
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Coverage" title="Local presence">
        <div className="philgen-convert__card">
          <p className="mb-1">
            <strong>NAP:</strong> {loc.nap_address}
          </p>
          <p className="mb-0">
            National desk: {siteConfig.phoneDisplay} · {siteConfig.email}
          </p>
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Services" title="What we deliver here">
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="philgen-convert__card">
              <h3>Site supervision</h3>
              <p className="mb-0">
                <Link href="/services/supervision">Oversight packages</Link>
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="philgen-convert__card">
              <h3>Project management</h3>
              <p className="mb-0">
                <Link href="/services/project-management">Programme control</Link>
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="philgen-convert__card">
              <h3>Consultation</h3>
              <p className="mb-0">
                <Link href="/services/consultation">Feasibility & costing</Link>
              </p>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Trust" title="Know before you commit">
        <p className="text-center mb-0">
          <Link href="/locations">All locations</Link> ·{" "}
          <Link href="/projects">Our projects</Link> ·{" "}
          <Link href="/guarantee">Guarantee</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title={`Start your ${loc.city} project`}
        body="Tell us the location, scope, and timeline — we reply with clear next steps."
      />
    </>
  );
}