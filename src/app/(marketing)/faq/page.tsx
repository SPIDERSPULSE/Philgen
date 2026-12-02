import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { PageHeader } from "@/components/marketing/page-header";
import { siteConfig } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Philgen construction services.",
};

export default async function FaqPage() {
  const supabase = await createClient();
  const { data: dbFaqs } = await supabase
    .from("philgen_faqs")
    .select("question, answer, category")
    .eq("is_published", true)
    .order("display_order", { ascending: true });

  return (
    <>
      <PageHeader title="Frequently Asked Questions" crumb="FAQ" />
      <AboveFoldCta
        title="Straight answers before you commit"
        body="Scope, timelines, budgets, and how we work — ask anything. We respond within one business day."
        secondaryHref="/contact"
        secondaryLabel="Ask a question"
      />
      {dbFaqs && dbFaqs.length > 0 ? (
        <div className="faqs">
          <div className="container">
            <div className="section-header text-center">
              <p>Knowledge base</p>
              <h2>From our team</h2>
            </div>
            <div className="row">
              {dbFaqs.map((f) => (
                <div className="col-md-6 mb-4" key={f.question}>
                  <h3 style={{ fontSize: 18, color: "#030f27" }}>{f.question}</h3>
                  <p className="mb-0">{f.answer}</p>
                  {f.category ? (
                    <p style={{ fontSize: 12, opacity: 0.7 }}>{f.category}</p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
      <FaqAccordion />
      <div className="service" style={{ paddingBottom: 45 }}>
        <div className="container text-center">
          <p>Didn&apos;t find your answer?</p>
          <Link className="btn" href="/contact">
            Contact {siteConfig.name}
          </Link>{" "}
          <Link className="btn" href="/estimator">
            Try the estimator
          </Link>
        </div>
      </div>
    </>
  );
}