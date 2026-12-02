import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { fallbackSpecialties } from "@/lib/marketing-content";
import { createClient } from "@/lib/supabase/server";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return fallbackSpecialties.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = fallbackSpecialties.find((s) => s.slug === slug);
  return { title: item?.title ?? "Specialty" };
}

export default async function SpecialtyDetailPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("philgen_specialties")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  const fallback = fallbackSpecialties.find((s) => s.slug === slug);
  const specialty = data ?? fallback;
  if (!specialty) notFound();

  return (
    <>
      <PageHeader title={specialty.title} crumb="Specialty" />
      <AboveFoldCta
        title={specialty.title}
        body={specialty.description}
        primaryHref="/contact"
        primaryLabel="Enquire"
      />
      <div className="about">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-4">
              <h3 style={{ color: "#030f27" }}>Who it&apos;s for</h3>
              <p>{specialty.who_for}</p>
            </div>
            <div className="col-md-4 mb-4">
              <h3 style={{ color: "#030f27" }}>Problem we solve</h3>
              <p>{specialty.problem_solved}</p>
            </div>
            <div className="col-md-4 mb-4">
              <h3 style={{ color: "#030f27" }}>What&apos;s included</h3>
              <p>{specialty.whats_included}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="service" style={{ paddingBottom: 45 }}>
        <div className="container text-center">
          <Link className="btn" href="/specialties">
            All specialties
          </Link>
        </div>
      </div>
    </>
  );
}