import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { QueryErrorBanner } from "@/components/ui/empty-state";
import { formatMoney } from "@/lib/admin/format";

const leadStatuses = ["new", "contacted", "quoted", "won", "lost"] as const;

export default async function AdminAnalyticsPage() {
  const supabase = await createClient();

  const leadCounts = await Promise.all(
    leadStatuses.map(async (status) => {
      const { count, error } = await supabase
        .from("philgen_leads")
        .select("*", { count: "exact", head: true })
        .eq("status", status);
      return { status, count: count ?? 0, error };
    }),
  );

  const [
    { count: projectCount, error: projectsError },
    { count: invoiceCount, error: invoicesError },
    { data: paidInvoices, error: paidError },
    { count: openTickets, error: ticketsError },
  ] = await Promise.all([
    supabase.from("philgen_projects").select("*", { count: "exact", head: true }),
    supabase.from("philgen_invoices").select("*", { count: "exact", head: true }),
    supabase.from("philgen_invoices").select("amount").eq("status", "paid"),
    supabase
      .from("philgen_tickets")
      .select("*", { count: "exact", head: true })
      .in("status", ["open", "pending"]),
  ]);

  const paidTotal =
    paidInvoices?.reduce((sum, row) => sum + Number(row.amount ?? 0), 0) ?? 0;

  const errors = [
    ...leadCounts.map((c) => c.error).filter(Boolean),
    projectsError,
    invoicesError,
    paidError,
    ticketsError,
  ].filter(Boolean) as { message: string }[];

  return (
    <div>
      <AdminPageTitle
        title="Analytics"
        description="Live counts from the database — no chart widgets."
      />

      {errors.length > 0 ? (
        <QueryErrorBanner message={errors[0].message} />
      ) : null}

      <section className="mt-8">
        <h2 className="text-xl font-bold">Leads by status</h2>
        <div className="mt-4 admin-kpi-grid">
          {leadCounts.map(({ status, count }) => (
            <div key={status} className="rounded-xl border border-line bg-white p-5">
              <p className="text-xs uppercase tracking-wide text-muted">{status}</p>
              <p className="mt-2 text-3xl font-bold">{count}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold">Operations</h2>
        <div className="mt-4 admin-kpi-grid">
          <div className="rounded-xl border border-line bg-white p-5">
            <p className="text-xs uppercase tracking-wide text-muted">Projects</p>
            <p className="mt-2 text-3xl font-bold">{projectCount ?? 0}</p>
          </div>
          <div className="rounded-xl border border-line bg-white p-5">
            <p className="text-xs uppercase tracking-wide text-muted">Invoices</p>
            <p className="mt-2 text-3xl font-bold">{invoiceCount ?? 0}</p>
          </div>
          <div className="rounded-xl border border-line bg-white p-5">
            <p className="text-xs uppercase tracking-wide text-muted">Paid total</p>
            <p className="mt-2 text-2xl font-bold">{formatMoney(paidTotal)}</p>
          </div>
          <div className="rounded-xl border border-line bg-white p-5">
            <p className="text-xs uppercase tracking-wide text-muted">Open tickets</p>
            <p className="mt-2 text-3xl font-bold">{openTickets ?? 0}</p>
          </div>
        </div>
      </section>
    </div>
  );
}