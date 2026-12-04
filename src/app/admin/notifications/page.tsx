import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";
import { AdminNotificationsList } from "@/components/admin/admin-notifications-list";

export default async function AdminNotificationsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <div>
        <AdminPageTitle title="Notifications" />
        <QueryErrorBanner message="Sign in required." />
      </div>
    );
  }

  const { data: rows, error } = await supabase
    .from("philgen_notifications")
    .select("id, title, body, href, read_at, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div>
      <AdminPageTitle
        title="Notifications"
        description="Your staff inbox — leads, tickets, and system alerts."
        actions={
          <Link href="/admin/leads" className="text-sm font-semibold underline">
            Open CRM
          </Link>
        }
      />
      {error ? <QueryErrorBanner message={error.message} /> : null}

      {rows && rows.length > 0 ? (
        <AdminNotificationsList items={rows} />
      ) : !error ? (
        <div className="mt-8">
          <EmptyState title="No notifications" description="The queue is empty." />
        </div>
      ) : null}
    </div>
  );
}
