import type { Metadata } from "next";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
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
      <AboveFoldCta
        title="Real client voices"
        body="We publish testimonials we can verify — no stock praise or filler quotes."
        primaryHref="/contact"
        primaryLabel="Start your project"
      />
      <div className="testimonial">
        <div className="container">
          <div className="section-header text-center">
            <p>Social proof</p>
            <h2>What clients say</h2>
          </div>
          {hasApproved ? (
            <div className="row">
              {rows.map((t) => (
                <div className="col-lg-6 mb-4" key={t.id}>
                  <div
                    className="p-4 h-100"
                    style={{ background: "#fff", borderTop: "3px solid #fdbe33" }}
                  >
                    <p>&ldquo;{t.quote}&rdquo;</p>
                    <h4 style={{ fontSize: 16, color: "#030f27" }}>
                      {t.client_name}
                      {t.rating ? ` · ${t.rating}/5` : ""}
                    </h4>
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
        </div>
      </div>
      <div className="about">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-4">
              <h3 style={{ color: "#030f27" }}>How we use feedback</h3>
              <p>Reviews inform training and handover checklists — not marketing spin.</p>
            </div>
            <div className="col-md-4 mb-4">
              <h3 style={{ color: "#030f27" }}>Moderation</h3>
              <p>Submissions are reviewed by {siteConfig.legalName} staff before publishing.</p>
            </div>
            <div className="col-md-4 mb-4">
              <h3 style={{ color: "#030f27" }}>Privacy</h3>
              <p>We never publish confidential project details without written consent.</p>
            </div>
          </div>
        </div>
      </div>
      <TestimonialSubmitForm />
    </>
  );
}