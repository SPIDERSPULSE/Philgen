import { PortalShell } from "@/components/portal/portal-shell";
import { getPortalActor } from "@/lib/portal-actor";
import { createClient } from "@/lib/supabase/server";

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const actor = await getPortalActor();
  const supabase = await createClient();

  let unreadNotifications = 0;
  const notifyUserId = actor?.clientUserId;
  if (notifyUserId) {
    const { count } = await supabase
      .from("philgen_notifications")
      .select("id", { count: "exact", head: true })
      .eq("user_id", notifyUserId)
      .is("read_at", null);
    unreadNotifications = count ?? 0;
  }

  return (
    <PortalShell
      readOnly={actor?.readOnly ?? false}
      impersonating={actor?.impersonating ?? false}
      unreadNotifications={unreadNotifications}
    >
      {children}
    </PortalShell>
  );
}