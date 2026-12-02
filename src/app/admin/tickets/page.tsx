import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";

export default async function AdminTicketsPage() {
  const supabase = await createClient();
  const { data: tickets, error } = await supabase
    .from("philgen_tickets")
    .select("id, subject, status, priority, created_at")
    .order("created_at", { ascending: false });

  return (
    <div>
      <AdminPageTitle title="Support tickets" description="Client support queue." />
      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-8 admin-card-list">
        {tickets && tickets.length > 0 ? (
          tickets.map((t) => (
            <Link
              key={t.id}
              href={`/admin/tickets/${t.id}`}
              className="admin-card-list__item block"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold">{t.subject}</span>
                <Badge>{t.status}</Badge>
                <Badge>{t.priority}</Badge>
              </div>
              <p className="mt-1 text-xs text-muted">
                {new Date(t.created_at).toLocaleString()}
              </p>
            </Link>
          ))
        ) : !error ? (
          <EmptyState title="No tickets" />
        ) : null}
      </div>
    </div>
  );
}