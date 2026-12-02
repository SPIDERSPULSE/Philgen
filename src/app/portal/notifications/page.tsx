import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryErrorBanner } from "@/components/ui/empty-state";

export default async function PortalNotificationsPage() {
  const { clientUserId } = await requirePortalScope();
  const supabase = await createClient();

  const { data: items, error } = await supabase
    .from("philgen_notifications")
    .select("id, title, body, href, read_at, created_at")
    .eq("user_id", clientUserId)
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Notifications</h1>
      <p className="mt-2 text-muted">Recent in-app updates for your account.</p>

      {error ? <QueryErrorBanner message={error.message} /> : null}

      {items && items.length > 0 ? (
        <ul className="mt-8 space-y-3">
          {items.map((n) => (
            <li
              key={n.id}
              className={`rounded-xl border border-line bg-white px-5 py-4 ${n.read_at ? "opacity-75" : ""}`}
            >
              <p className="font-semibold text-navy">{n.title}</p>
              {n.body ? <p className="mt-1 text-sm text-muted">{n.body}</p> : null}
              <p className="mt-2 text-xs text-muted">
                {new Date(n.created_at).toLocaleString()}
              </p>
              {n.href ? (
                <Link href={n.href} className="mt-2 inline-block text-sm font-semibold text-orange">
                  View
                </Link>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8">
          <EmptyState
            title="No notifications"
            description="You are up to date. Project and billing alerts will appear here."
            action={
              <Link href="/portal/settings" className="text-sm font-semibold text-orange">
                Notification settings
              </Link>
            }
          />
        </div>
      )}
    </div>
  );
}