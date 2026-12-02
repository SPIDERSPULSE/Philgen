import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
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
      <AboveFoldCta
        title="Niche expertise, same accountability"
        body="Deep dives for renovation, fit-out, remote supervision, and more."
        primaryHref="/contact"
        primaryLabel="Discuss your niche"
      />
      <div className="service">
        <div className="container">
          <div className="section-header text-center">
            <p>Verticals</p>
            <h2>Choose a specialty</h2>
          </div>
          <div className="row">
            {items.map((s) => (
              <div className="col-md-6 mb-4" key={s.slug}>
                <div
                  className="p-4 h-100"
                  style={{ background: "#fff", borderTop: "3px solid #fdbe33" }}
                >
                  <h3 style={{ fontSize: 20 }}>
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
        </div>
      </div>
      <div className="about" style={{ paddingBottom: 45 }}>
        <div className="container text-center">
          <Link className="btn" href="/services">
            All services
          </Link>
        </div>
      </div>
    </>
  );
}