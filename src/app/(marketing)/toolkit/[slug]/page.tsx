import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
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
      <AboveFoldCta
        title={asset.title}
        body={asset.description}
        primaryHref="/toolkit"
        primaryLabel="All toolkit items"
      />
      <div className="about">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <ToolkitLeadGate slug={slug} title={asset.title} fileUrl={fileUrl} />
              <p style={{ fontSize: 14 }}>
                By downloading you agree to our <Link href="/privacy">privacy policy</Link>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}