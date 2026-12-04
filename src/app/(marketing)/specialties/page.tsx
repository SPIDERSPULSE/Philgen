import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { fallbackSpecialties } from "@/lib/marketing-content";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Specialties",
  description: "Construction specialty verticals from Philgen.",
};

export default async function SpecialtiesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("philgen_specialties")
    .select("slug, title, description, who_for")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  const items =
    data && data.length > 0
      ? data
      : fallbackSpecialties.map((s) => ({
          slug: s.slug,
          title: s.title,
          description: s.description,
          who_for: s.who_for,
        }));

  return (
    <>
      <PageHeader title="Specialties" crumb="Specialties" />

      <ConvertSection
        id="promise"
        eyebrow="Specialties"
        title="Niche expertise, same accountability"
      >
        <p className="philgen-convert__lead text-center">
          Deep dives for renovation, fit-out, remote supervision, and more.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Discuss your niche
          </Link>
          <Link className="btn philgen-btn-secondary" href="/services">
            All services
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Verticals" title="Choose a specialty">
        <div className="row">
          {items.map((s) => (
            <div className="col-md-6 mb-4" key={s.slug}>
              <div className="philgen-convert__card h-100">
                <h3>
                  <Link href={`/specialties/${s.slug}`}>{s.title}</Link>
                </h3>
                <p>{s.description}</p>
                <p className="mb-0" style={{ fontSize: 14 }}>
                  <strong>For:</strong> {s.who_for}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Services" title="Backed by core delivery">
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="philgen-convert__card">
              <span className="philgen-convert__path">/services/supervision</span>
              <h3>Site supervision</h3>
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
              <span className="philgen-convert__path">/services/construction</span>
              <h3>Construction</h3>
              <p className="mb-0">
                <Link href="/services/construction">Open →</Link>
              </p>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Guides" title="Related reads">
        <p className="text-center mb-0">
          <Link href="/for-homeowners">For homeowners</Link> ·{" "}
          <Link href="/for-developers">For developers</Link> ·{" "}
          <Link href="/why-philgen">Why Philgen</Link> ·{" "}
          <Link href="/faq">FAQ</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Not sure which specialty fits?"
        body="Tell us the project type and location — we route you to the right vertical and service."
      />
    </>
  );
}