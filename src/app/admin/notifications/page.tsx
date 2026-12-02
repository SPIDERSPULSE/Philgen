import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";

export default async function AdminNotificationsPage() {
  const supabase = await createClient();
  const { data: rows, error } = await supabase
    .from("philgen_notifications")
    .select("id, title, body, href, read_at, created_at, user_id")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div>
      <AdminPageTitle
        title="Notifications"
        description="Recent in-app notifications across staff and clients."
      />
      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-8 admin-card-list">
        {rows && rows.length > 0 ? (
          rows.map((n) => (
            <article
              key={n.id}
              className={`admin-card-list__item ${n.read_at ? "" : "border-l-4 border-l-orange"}`}
            >
              <h2 className="font-bold">{n.title}</h2>
              <p className="mt-1 text-sm text-muted">{n.body}</p>
              {n.href ? (
                <p className="mt-1 text-xs font-semibold text-navy">{n.href}</p>
              ) : null}
              <p className="mt-2 text-xs text-muted">
                {new Date(n.created_at).toLocaleString()}
                {n.read_at ? " · read" : " · unread"}
              </p>
            </article>
          ))
        ) : !error ? (
          <EmptyState title="No notifications" description="The queue is empty." />
        ) : null}
      </div>
    </div>
  );
}