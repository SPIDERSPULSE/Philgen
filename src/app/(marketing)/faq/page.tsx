import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { FaqAccordion } from "@/components/marketing/faq-accordion";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { JsonLd, faqJsonLd } from "@/components/seo/json-ld";
import { faqs, siteConfig } from "@/lib/site";
import { createPublicClient } from "@/lib/supabase/public";

export const metadata = pageMeta("/faq");

export default async function FaqPage() {
  const supabase = createPublicClient();
  const { data: dbFaqs } = await supabase
    .from("philgen_faqs")
    .select("question, answer, category")
    .eq("is_published", true)
    .order("display_order", { ascending: true });

  return (
    <>
      <JsonLd
        data={faqJsonLd([
          ...faqs,
          ...(dbFaqs ?? [])
            .filter((f) => !faqs.some((x) => x.q === f.question))
            .map((f) => ({ q: f.question, a: f.answer })),
        ])}
      />
      <PageHeader title="Frequently Asked Questions" crumb="FAQ" />

      <ConvertSection
        id="promise"
        eyebrow="FAQ"
        title="Straight answers before you commit"
      >
        <p className="philgen-convert__lead text-center">
          Scope, timelines, budgets, and how we work — ask anything. We respond
          within one business day.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Ask a question
          </Link>
          <Link className="btn philgen-btn-secondary" href="/estimator">
            Estimate cost
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Topics" title="What clients ask first">
        <ul className="philgen-convert__list text-center" style={{ display: "inline-block", textAlign: "left" }}>
          <li>Scope, pricing, and what supervision includes</li>
          <li>Timelines, permits, and payment milestones</li>
          <li>Remote owners and weekly reporting</li>
        </ul>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Answers" title="From our team">
        {dbFaqs && dbFaqs.length > 0 ? (
          <div className="row">
            {dbFaqs.map((f) => (
              <div className="col-md-6 mb-4" key={f.question}>
                <div className="philgen-convert__card h-100">
                  <h3 style={{ fontSize: 18 }}>{f.question}</h3>
                  <p className="mb-0">{f.answer}</p>
                  {f.category ? (
                    <p style={{ fontSize: 12, opacity: 0.7 }} className="mb-0 mt-2">
                      {f.category}
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        ) : null}
        <FaqAccordion />
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Go deeper" title="Related guides">
        <p className="text-center mb-0">
          <Link href="/process">Our process</Link> ·{" "}
          <Link href="/guarantee">Guarantee</Link> ·{" "}
          <Link href="/services">Services</Link> ·{" "}
          <Link href="/why-philgen">Why Philgen</Link>
        </p>
      </ConvertSection>

      <ConvertCloseCta
        title={`Didn't find your answer?`}
        body={`Contact ${siteConfig.name} or run the estimator — we reply with clear next steps.`}
        primaryLabel={`Contact ${siteConfig.name}`}
        secondaryHref="/estimator"
        secondaryLabel="Try the estimator"
      />
    </>
  );
}