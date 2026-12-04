import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryErrorBanner } from "@/components/ui/empty-state";
import { NotificationsList } from "@/components/portal/notifications-list";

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
        <NotificationsList items={items} />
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
