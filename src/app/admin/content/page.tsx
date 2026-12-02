import { createClient } from "@/lib/supabase/server";
import { TestimonialCreateForm } from "@/components/admin/testimonial-create-form";
import { FaqCreateForm } from "@/components/admin/faq-create-form";

export default async function AdminContentPage() {
  const supabase = await createClient();
  const [{ data: testimonials }, { data: faqs }] = await Promise.all([
    supabase
      .from("philgen_testimonials")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("philgen_faqs")
      .select("*")
      .order("display_order"),
  ]);

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Content CMS</h1>
      <p className="mt-2 text-muted">
        Manage testimonials and FAQ content for the public site.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div>
          <TestimonialCreateForm />
          <ul className="mt-4 space-y-3">
            {testimonials?.map((t) => (
              <li key={t.id} className="rounded-xl border border-line bg-white p-4 text-sm">
                <p className="font-semibold">{t.client_name}</p>
                <p className="mt-1 text-muted">“{t.quote}”</p>
                <p className="mt-2 text-xs uppercase tracking-wide">
                  {t.is_approved ? "Approved" : "Pending"}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <FaqCreateForm />
          <ul className="mt-4 space-y-3">
            {faqs?.map((f) => (
              <li key={f.id} className="rounded-xl border border-line bg-white p-4 text-sm">
                <p className="font-semibold">{f.question}</p>
                <p className="mt-1 text-muted">{f.answer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
