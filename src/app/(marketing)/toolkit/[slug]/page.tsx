import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { ToolkitLeadGate } from "@/components/marketing/toolkit-lead-gate";
import { fallbackToolkit } from "@/lib/marketing-content";
import { createClient } from "@/lib/supabase/server";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return fallbackToolkit.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = fallbackToolkit.find((t) => t.slug === slug);
  return { title: item?.title ?? "Toolkit" };
}

export default async function ToolkitDetailPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("philgen_toolkit_assets")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  const fallback = fallbackToolkit.find((t) => t.slug === slug);
  const asset = data ?? fallback;
  if (!asset) notFound();

  const fileUrl = "file_url" in asset ? asset.file_url : fallback?.file_url ?? "";

  return (
    <>
      <PageHeader title={asset.title} crumb="Toolkit" />

      <ConvertSection id="promise" eyebrow="Toolkit" title={asset.title}>
        <p className="philgen-convert__lead text-center">{asset.description}</p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn philgen-btn-secondary" href="/toolkit">
            All toolkit items
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Audience" title="Who this helps">
        <p className="text-center mb-0">
          Owners and site leads planning Kenyan builds — use before breaking
          ground or during weekly site reviews.
        </p>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Download" title="Get your copy">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <ToolkitLeadGate slug={slug} title={asset.title} fileUrl={fileUrl} />
            <p style={{ fontSize: 14 }}>
              By downloading you agree to our <Link href="/privacy">privacy policy</Link>.
            </p>
          </div>
        </div>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Trust" title="After you download">
        <p className="text-center mb-0">
          <Link href="/services/consultation">Book consultation</Link> ·{" "}
          <Link href="/toolkit/planning-checklist">Planning checklist</Link> ·{" "}
          <Link href="/faq">FAQ</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Need hands-on help with this checklist?"
        body="Send your site details — we can walk through the document on a short call."
      />
    </>
  );
}