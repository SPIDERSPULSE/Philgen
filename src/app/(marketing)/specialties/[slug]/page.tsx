import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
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

      <ConvertSection id="promise" eyebrow="Specialty" title={specialty.title}>
        <p className="philgen-convert__lead text-center">{specialty.description}</p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Enquire
          </Link>
          <Link className="btn philgen-btn-secondary" href="/specialties">
            All specialties
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Audience" title="Who it's for">
        <div className="philgen-convert__card text-center">
          <p className="mb-0">{specialty.who_for}</p>
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Delivery" title="What you get">
        <div className="row">
          <div className="col-md-6 mb-4">
            <div className="philgen-convert__card h-100">
              <h3>Problem we solve</h3>
              <p className="mb-0">{specialty.problem_solved}</p>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="philgen-convert__card h-100">
              <h3>What&apos;s included</h3>
              <p className="mb-0">{specialty.whats_included}</p>
            </div>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Next" title="Pair with a service">
        <p className="text-center mb-0">
          <Link href="/services/consultation">Consultation</Link> ·{" "}
          <Link href="/services/supervision">Supervision</Link> ·{" "}
          <Link href="/process">Our process</Link> ·{" "}
          <Link href="/guarantee">Guarantee</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title={`Start a ${specialty.title} conversation`}
        body="Share location, scope, and timing — we reply with clear next steps."
      />
    </>
  );
}