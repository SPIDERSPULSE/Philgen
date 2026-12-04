import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import {
  ConvertCloseCta,
  ConvertSection,
} from "@/components/marketing/convert-sections";
import { TestimonialSubmitForm } from "@/components/marketing/testimonial-submit-form";
import { siteConfig } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Client feedback for Philgen construction and project management.",
};

export default async function TestimonialsPage() {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("philgen_testimonials")
    .select("id, client_name, quote, rating, created_at")
    .eq("is_approved", true)
    .order("display_order", { ascending: true });

  const hasApproved = rows && rows.length > 0;

  return (
    <>
      <PageHeader title="Testimonials" crumb="Testimonials" />

      <ConvertSection id="promise" eyebrow="Testimonials" title="Real client voices">
        <p className="philgen-convert__lead text-center">
          We publish testimonials we can verify — no stock praise or filler
          quotes.
        </p>
        <div className="philgen-convert__cta-row text-center">
          <Link className="btn" href="/contact">
            Start your project
          </Link>
          <Link className="btn philgen-btn-secondary" href="/projects/case-studies">
            Case studies
          </Link>
        </div>
      </ConvertSection>

      <ConvertSection id="fit" eyebrow="Audience" title="Who shares feedback">
        <p className="text-center mb-0">
          Homeowners, businesses, and developers who used supervision, PM, or
          build packages — published only with consent.
        </p>
      </ConvertSection>

      <ConvertSection id="delivery" eyebrow="Social proof" title="What clients say">
        {hasApproved ? (
          <div className="row">
            {rows.map((t) => (
              <div className="col-lg-6 mb-4" key={t.id}>
                <div className="philgen-convert__card h-100">
                  <p>&ldquo;{t.quote}&rdquo;</p>
                  <h3 style={{ fontSize: 16 }}>
                    {t.client_name}
                    {t.rating ? ` · ${t.rating}/5` : ""}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="philgen-empty-state">
            <h3>No published testimonials yet</h3>
            <p>
              We&apos;re collecting verified client feedback. Be the first to
              share your experience below, or ask us for references on active
              projects.
            </p>
            <Link className="btn" href="/contact">
              Request references
            </Link>
          </div>
        )}
      </ConvertSection>

      <ConvertSection id="proof" eyebrow="Policy" title="How we use feedback">
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="philgen-convert__card h-100">
              <h3>How we use feedback</h3>
              <p className="mb-0">
                Reviews inform training and handover checklists — not marketing
                spin.
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="philgen-convert__card h-100">
              <h3>Moderation</h3>
              <p className="mb-0">
                Submissions are reviewed by {siteConfig.legalName} staff before
                publishing.
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="philgen-convert__card h-100">
              <h3>Privacy</h3>
              <p className="mb-0">
                We never publish confidential project details without written
                consent.
              </p>
            </div>
          </div>
        </div>
        <TestimonialSubmitForm />
      </ConvertSection>

      <ConvertCloseCta
        title="Want references on an active project?"
        body="Ask during consultation — we share contacts when clients have agreed."
      />
    </>
  );
}