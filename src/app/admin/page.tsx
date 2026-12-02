import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatMoney } from "@/lib/admin/format";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const [
    { count: newLeads },
    { count: activeProjects },
    { count: wonLeads },
    { count: openTickets },
    { count: draftInvoices },
    { count: clientProfiles },
    { data: recentLeads },
    { data: unpaidInvoices },
  ] = await Promise.all([
    supabase
      .from("philgen_leads")
      .select("*", { count: "exact", head: true })
      .eq("status", "new"),
    supabase
      .from("philgen_projects")
      .select("*", { count: "exact", head: true })
      .neq("status", "completed"),
    supabase
      .from("philgen_leads")
      .select("*", { count: "exact", head: true })
      .eq("status", "won"),
    supabase
      .from("philgen_tickets")
      .select("*", { count: "exact", head: true })
      .in("status", ["open", "pending"]),
    supabase
      .from("philgen_invoices")
      .select("*", { count: "exact", head: true })
      .eq("status", "draft"),
    supabase
      .from("philgen_profiles")
      .select("*", { count: "exact", head: true })
      .eq("role", "client"),
    supabase
      .from("philgen_leads")
      .select("id, name, email, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("philgen_invoices")
      .select("amount")
      .in("status", ["sent", "overdue"]),
  ]);

  const outstanding =
    unpaidInvoices?.reduce((sum, row) => sum + Number(row.amount ?? 0), 0) ?? 0;

  const kpis = [
    { label: "New leads", value: newLeads ?? 0, href: "/admin/leads" },
    { label: "Active projects", value: activeProjects ?? 0, href: "/admin/projects" },
    { label: "Won leads", value: wonLeads ?? 0, href: "/admin/leads" },
    { label: "Open tickets", value: openTickets ?? 0, href: "/admin/tickets" },
    { label: "Draft invoices", value: draftInvoices ?? 0, href: "/admin/invoices" },
    { label: "Clients", value: clientProfiles ?? 0, href: "/admin/clients" },
    {
      label: "Outstanding billing",
      value: formatMoney(outstanding),
      href: "/admin/invoices",
      isText: true,
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Admin dashboard</h1>
      <p className="mt-2 text-muted">KPI overview for Philgen operations.</p>

      <div className="mt-8 admin-kpi-grid">
        {kpis.map((kpi) => (
          <Link
            key={kpi.label}
            href={kpi.href}
            className="rounded-xl border border-line bg-white p-5 transition hover:border-navy/30"
          >
            <p className="text-xs uppercase tracking-wide text-muted">{kpi.label}</p>
            <p className={`mt-2 font-bold ${kpi.isText ? "text-xl" : "text-3xl"}`}>
              {kpi.value}
            </p>
          </Link>
        ))}
      </div>

      <section className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold">Recent leads</h2>
          <Link href="/admin/leads/kanban" className="text-sm font-semibold text-navy underline">
            Open kanban
          </Link>
        </div>
        <div className="mt-4 overflow-hidden rounded-xl border border-line bg-white admin-hide-mobile">
          <table className="w-full text-left text-sm">
            <thead className="bg-sand text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentLeads && recentLeads.length > 0 ? (
                recentLeads.map((lead) => (
                  <tr key={lead.id} className="border-t border-line">
                    <td className="px-4 py-3 font-medium">{lead.name}</td>
                    <td className="px-4 py-3 text-muted">{lead.email}</td>
                    <td className="px-4 py-3">{lead.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-4 py-6 text-muted" colSpan={3}>
                    No leads yet. Contact form submissions will appear here.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="mt-4 admin-card-list md:hidden">
          {recentLeads?.map((lead) => (
            <article key={lead.id} className="admin-card-list__item">
              <p className="font-semibold">{lead.name}</p>
              <p className="text-sm text-muted">{lead.email}</p>
              <p className="text-sm">{lead.status}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}