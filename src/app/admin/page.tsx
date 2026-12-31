import Link from "next/link";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { buttonVariants } from "@/components/ui/button";
import { formatMoney } from "@/lib/admin/format";
import { getBriefing } from "@/lib/beryl/staff-agent";
import { formatBookingTime, isUpcoming, listBookings } from "@/lib/bookings";
import { requireStaff } from "@/lib/staff";

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export default async function AdminDashboardPage() {
  const { db, firstName } = await requireStaff();
  const [b, { bookings }, { data: recentLeads }, { data: unpaid }] = await Promise.all([
    getBriefing(db),
    listBookings(db),
    db
      .from("philgen_leads")
      .select("id, name, service_interested, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    db.from("philgen_invoices").select("amount, currency").in("status", ["sent", "overdue"]),
  ]);

  const todo = [
    { n: b.bookingsToConfirm, text: `${plural(b.bookingsToConfirm, "booking")} to confirm`, href: "/admin/bookings" },
    { n: b.newLeads, text: `${plural(b.newLeads, "new lead")} to contact`, href: "/admin/leads" },
    { n: b.openTickets, text: `${plural(b.openTickets, "open ticket")} to answer`, href: "/admin/tickets" },
    { n: b.overdueInvoices, text: `${plural(b.overdueInvoices, "invoice")} past due`, href: "/admin/invoices" },
    { n: b.draftInvoices, text: `${plural(b.draftInvoices, "draft invoice")} to send`, href: "/admin/invoices" },
  ].filter((t) => t.n > 0);

  // Amounts are only added up within one currency.
  const owed = new Map<string, number>();
  for (const row of unpaid ?? []) {
    const currency = row.currency || "KES";
    owed.set(currency, (owed.get(currency) ?? 0) + Number(row.amount ?? 0));
  }
  const kpis = [
    { label: "Active projects", value: b.activeProjects, href: "/admin/projects" },
    { label: "Upcoming bookings", value: b.upcomingBookings, href: "/admin/bookings" },
    {
      label: "Unpaid invoices",
      value: owed.size ? [...owed].map(([c, n]) => formatMoney(n, c)).join(" + ") : formatMoney(0),
      href: "/admin/invoices",
    },
    { label: "Chats this week", value: b.chatsThisWeek, href: "/admin/chats" },
  ];
  const next = bookings.filter(isUpcoming).slice(0, 5);

  return (
    <div>
      <AdminPageTitle
        title={firstName ? `Hello, ${firstName}` : "Dashboard"}
        description={todo.length ? "Here is what needs you now." : "Nothing is waiting for you right now."}
        actions={
          <Link href="/admin/beryl" className={buttonVariants()}>
            <i className="fas fa-comment-dots" aria-hidden /> Ask Beryl
          </Link>
        }
      />

      {todo.length ? (
        <ul className="admin-todo">
          {todo.map((t) => (
            <li key={t.text}>
              <Link href={t.href}>
                <span>{t.text}</span>
                <i className="fas fa-chevron-right" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-6 admin-kpi-grid">
        {kpis.map((kpi) => (
          <Link key={kpi.label} href={kpi.href} className="admin-kpi">
            <span>{kpi.label}</span>
            <strong>{kpi.value}</strong>
          </Link>
        ))}
      </div>

      <div className="admin-columns">
        <section>
          <div className="admin-section-head">
            <h2>Next bookings</h2>
            <Link href="/admin/bookings">All bookings</Link>
          </div>
          {next.length ? (
            <ul className="admin-rows">
              {next.map((x) => (
                <li key={x.id}>
                  <Link href="/admin/bookings">
                    <strong>{x.name}</strong>
                    <span>
                      {x.visit}, {formatBookingTime(x.date, x.time)}
                    </span>
                    <em>{x.status}</em>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="admin-none">No upcoming bookings. Beryl adds them here from the website chat.</p>
          )}
        </section>
        <section>
          <div className="admin-section-head">
            <h2>Recent leads</h2>
            <Link href="/admin/leads">All leads</Link>
          </div>
          {recentLeads?.length ? (
            <ul className="admin-rows">
              {recentLeads.map((lead) => (
                <li key={lead.id}>
                  <Link href="/admin/leads">
                    <strong>{lead.name}</strong>
                    <span>{lead.service_interested || "General enquiry"}</span>
                    <em>{lead.status}</em>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="admin-none">No leads yet. Website enquiries appear here.</p>
          )}
        </section>
      </div>
    </div>
  );
}
