import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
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

      <ConvertSection
        id="promise"
        eyebrow="Toolkit"
        title="Practical downloads for Kenyan builds"
      >
        <p className="philgen-convert__lead text-center">
          Email-gated checklists — we follow up only if you ask.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Need custom help
          </Link>
          <Link className="btn philgen-btn-secondary" href="/estimator">
            Estimate cost
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Free resources" title="Pick a toolkit item">
        <div className="row">
          {items.map((t) => (
            <div className="col-md-6 mb-4" key={t.slug}>
              <div className="philgen-convert__card h-100">
                <h3>
                  <Link href={`/toolkit/${t.slug}`}>{t.title}</Link>
                </h3>
                <p className="mb-0">{t.description}</p>
              </div>
            </div>
          ))}
        </div>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="How it works" title="Download flow">
        <ul className="philgen-convert__list">
          <li>Choose a checklist or template</li>
          <li>Confirm email — link arrives instantly</li>
          <li>Use on site; ask us if you need a tailored version</li>
        </ul>
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="More" title="Related resources">
        <p className="text-center mb-0">
          <Link href="/resources">Resource hub</Link> ·{" "}
          <Link href="/process">Our process</Link> ·{" "}
          <Link href="/privacy">Privacy policy</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title="Want a checklist built for your project?"
        body="Describe scope and location — we point you to the right toolkit item or a consultation."
        secondaryHref="/resources"
        secondaryLabel="All resources"
      />
    </>
  );
}