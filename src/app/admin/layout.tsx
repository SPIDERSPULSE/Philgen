import type { Metadata } from "next";
import Link from "next/link";
import "@/styles/admin-mobile.css";
import { AdminBreadcrumbs } from "@/components/admin/admin-breadcrumbs";
import { AdminNav } from "@/components/admin/admin-nav";
import { listBookings } from "@/lib/bookings";
import { requireStaff } from "@/lib/staff";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { db, user } = await requireStaff();
  const [unread, leads, tickets, { bookings }] = await Promise.all([
    db
      .from("philgen_notifications")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .is("read_at", null),
    db.from("philgen_leads").select("id", { count: "exact", head: true }).eq("status", "new"),
    db
      .from("philgen_tickets")
      .select("id", { count: "exact", head: true })
      .in("status", ["open", "pending"]),
    listBookings(db),
  ]);

  return (
    <div className="admin-shell philgen-panel-shell">
      <AdminNav
        unreadNotifications={unread.count ?? 0}
        newLeads={leads.count ?? 0}
        openTickets={tickets.count ?? 0}
        bookingsToConfirm={bookings.filter((b) => b.status === "requested").length}
      />
      <div className="philgen-panel-main">
        <header className="philgen-panel-header">
          <AdminBreadcrumbs />
          <Link href="/" className="philgen-panel-header__link">
            View site
          </Link>
        </header>
        <div className="philgen-panel-body">{children}</div>
      </div>
    </div>
  );
}
