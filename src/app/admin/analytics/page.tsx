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

  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

  const [
    { count: projectCount, error: projectsError },
    { count: invoiceCount, error: invoicesError },
    { data: paidInvoices, error: paidError },
    { count: openTickets, error: ticketsError },
    { count: viewsWeek, error: viewsError },
    { data: recentViews, error: recentError },
  ] = await Promise.all([
    supabase.from("philgen_projects").select("*", { count: "exact", head: true }),
    supabase.from("philgen_invoices").select("*", { count: "exact", head: true }),
    supabase.from("philgen_invoices").select("amount").eq("status", "paid"),
    supabase
      .from("philgen_tickets")
      .select("*", { count: "exact", head: true })
      .in("status", ["open", "pending"]),
    supabase
      .from("philgen_page_events")
      .select("*", { count: "exact", head: true })
      .gte("created_at", weekAgo),
    supabase
      .from("philgen_page_events")
      .select("path, referrer_host, created_at")
      .order("created_at", { ascending: false })
      .limit(400),
  ]);

  const paidTotal =
    paidInvoices?.reduce((sum, row) => sum + Number(row.amount ?? 0), 0) ?? 0;

  const topPages = new Map<string, number>();
  const topSources = new Map<string, number>();
  for (const row of recentViews ?? []) {
    const path = String(row.path ?? "/").split("?")[0] || "/";
    topPages.set(path, (topPages.get(path) ?? 0) + 1);
    if (row.referrer_host) {
      topSources.set(row.referrer_host, (topSources.get(row.referrer_host) ?? 0) + 1);
    }
  }
  const rank = (m: Map<string, number>) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
  const rankedPages = rank(topPages);
  const rankedSources = rank(topSources);

  const errors = [
    ...leadCounts.map((c) => c.error).filter(Boolean),
    projectsError,
    invoicesError,
    paidError,
    ticketsError,
  ].filter(Boolean) as { message: string }[];

  const analyticsSetupError = viewsError || recentError;

  return (
    <div>
      <AdminPageTitle
        title="Analytics"
        description="Lead counts, operations, and first-party page visits from the website."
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
        <h2 className="text-xl font-bold">Website visits</h2>
        {analyticsSetupError ? (
          <p className="mt-3 text-sm text-muted">
            Visit counts will appear here after the page-events table is available.
            Until then, lead and operations numbers still update as usual.
          </p>
        ) : (
          <>
            <div className="mt-4 admin-kpi-grid">
              <div className="rounded-xl border border-line bg-white p-5">
                <p className="text-xs uppercase tracking-wide text-muted">Views, last 7 days</p>
                <p className="mt-2 text-3xl font-bold">{viewsWeek ?? 0}</p>
              </div>
              <div className="rounded-xl border border-line bg-white p-5">
                <p className="text-xs uppercase tracking-wide text-muted">Pages in recent sample</p>
                <p className="mt-2 text-3xl font-bold">{topPages.size}</p>
              </div>
            </div>
            <div className="mt-6 rounded-xl border border-line bg-white p-5">
              <h3 className="font-bold">Most visited pages</h3>
              {rankedPages.length === 0 ? (
                <p className="mt-3 text-sm text-muted">
                  No consented visits recorded yet. Counts start after a visitor accepts cookies.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {rankedPages.map(([path, count]) => (
                    <li key={path} className="flex items-center justify-between gap-4 text-sm">
                      <span>{path}</span>
                      <strong>{count}</strong>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {rankedSources.length > 0 ? (
              <div className="mt-6 rounded-xl border border-line bg-white p-5">
                <h3 className="font-bold">Where visitors came from</h3>
                <ul className="mt-3 space-y-2">
                  {rankedSources.map(([host, count]) => (
                    <li key={host} className="flex items-center justify-between gap-4 text-sm">
                      <span>{host}</span>
                      <strong>{count}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </>
        )}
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
