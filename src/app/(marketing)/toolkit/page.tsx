import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import { fallbackToolkit } from "@/lib/marketing-content";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Toolkit",
  description: "Free construction checklists and templates from Philgen.",
};

export default async function ToolkitPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("philgen_toolkit_assets")
    .select("slug, title, description")
    .eq("is_active", true)
    .order("title");

  const items =
    data && data.length > 0
      ? data
      : fallbackToolkit.map((t) => ({
          slug: t.slug,
          title: t.title,
          description: t.description,
        }));

  return (
    <>
      <PageHeader title="Toolkit" crumb="Toolkit" />
      <AboveFoldCta
        title="Practical downloads for Kenyan builds"
        body="Email-gated checklists — we follow up only if you ask."
        primaryHref="/contact"
        primaryLabel="Need custom help"
      />
      <div className="service">
        <div className="container">
          <div className="section-header text-center">
            <p>Free resources</p>
            <h2>Pick a toolkit item</h2>
          </div>
          <div className="row">
            {items.map((t) => (
              <div className="col-md-6 mb-4" key={t.slug}>
                <div
                  className="p-4 h-100"
                  style={{ background: "#fff", borderTop: "3px solid #fdbe33" }}
                >
                  <h3 style={{ fontSize: 20 }}>
                    <Link href={`/toolkit/${t.slug}`}>{t.title}</Link>
                  </h3>
                  <p className="mb-0">{t.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="about" style={{ paddingBottom: 45 }}>
        <div className="container text-center">
          <Link className="btn" href="/resources">
            More resources
          </Link>
        </div>
      </div>
    </>
  );
}