import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { InvoiceCreateForm } from "@/components/admin/invoice-create-form";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";
import { formatMoney } from "@/lib/admin/format";
import { Badge } from "@/components/ui/badge";

export default async function AdminInvoicesPage() {
  const stripeConfigured = Boolean(process.env.STRIPE_SECRET_KEY);
  const supabase = await createClient();
  const { data: invoices, error } = await supabase
    .from("philgen_invoices")
    .select("id, amount, currency, status, due_date, created_at")
    .order("created_at", { ascending: false });

  return (
    <div>
      <AdminPageTitle title="Invoices" description="Billing records and drafts." />
      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <InvoiceCreateForm stripeConfigured={stripeConfigured} />
        <div className="admin-card-list">
          {invoices && invoices.length > 0 ? (
            invoices.map((inv) => (
              <article key={inv.id} className="admin-card-list__item">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold">
                    {formatMoney(Number(inv.amount), inv.currency)}
                  </span>
                  <Badge>{inv.status}</Badge>
                </div>
                <p className="mt-1 text-xs text-muted">
                  Due {inv.due_date ?? "—"} · {new Date(inv.created_at).toLocaleDateString()}
                </p>
                <Link
                  href={`/admin/invoices/${inv.id}/print`}
                  className="mt-2 inline-block text-sm font-semibold text-navy underline"
                >
                  Print
                </Link>
              </article>
            ))
          ) : !error ? (
            <EmptyState title="No invoices yet" />
          ) : null}
        </div>
      </div>
    </div>
  );
}