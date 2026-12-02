import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { QuoteCreateForm } from "@/components/admin/quote-create-form";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";
import { formatMoney } from "@/lib/admin/format";
import { Badge } from "@/components/ui/badge";

export default async function AdminQuotesPage() {
  const supabase = await createClient();
  const { data: quotes, error } = await supabase
    .from("philgen_quotes")
    .select("id, title, status, total, created_at")
    .order("created_at", { ascending: false });

  return (
    <div>
      <AdminPageTitle title="Quotes" description="Estimates linked to leads or projects." />
      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <QuoteCreateForm />
        <div className="admin-card-list">
          {quotes && quotes.length > 0 ? (
            quotes.map((q) => (
              <article key={q.id} className="admin-card-list__item">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold">{q.title}</span>
                  <Badge>{q.status}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {formatMoney(Number(q.total))} · {new Date(q.created_at).toLocaleDateString()}
                </p>
              </article>
            ))
          ) : !error ? (
            <EmptyState title="No quotes yet" />
          ) : null}
        </div>
      </div>
    </div>
  );
}