import { createServiceClient } from "@/lib/supabase/server";

type NotificationPrefs = {
  email?: boolean;
  push?: boolean;
  marketing?: boolean;
};

function prefsAllowInApp(prefs: NotificationPrefs | null | undefined) {
  // Default on when prefs missing (legacy profiles).
  if (!prefs || typeof prefs !== "object") return true;
  if (typeof prefs.push === "boolean") return prefs.push;
  return true;
}

async function getDb() {
  return createServiceClient();
}

export async function createNotification(
  userId: string,
  title: string,
  body: string,
  href = "",
  options?: { actorUserId?: string | null; kind?: "transactional" | "marketing" },
) {
  const supabase = await getDb();

  const { data: profile } = await supabase
    .from("philgen_profiles")
    .select("notification_prefs")
    .eq("id", userId)
    .maybeSingle();

  const prefs = profile?.notification_prefs as NotificationPrefs | null;
  if (options?.kind === "marketing" && prefs?.marketing === false) {
    return { error: null, id: null, skipped: true as const };
  }
  if (!prefsAllowInApp(prefs)) {
    return { error: null, id: null, skipped: true as const };
  }

  const { data, error } = await supabase
    .from("philgen_notifications")
    .insert({
      user_id: userId,
      title,
      body,
      href,
    })
    .select("id")
    .maybeSingle();

  if (!error) {
    await supabase.from("philgen_activity_log").insert({
      user_id: options?.actorUserId ?? null,
      action: "notification.created",
      entity: "philgen_notifications",
      entity_id: data?.id ?? userId,
      meta: { title, href, recipient: userId },
    });
  }

  return { error, id: data?.id, skipped: false as const };
}

export async function notifyStaffAdmins(
  title: string,
  body: string,
  href = "",
  actorUserId?: string | null,
) {
  const supabase = await getDb();
  const { data: staff, error: staffError } = await supabase
    .from("philgen_profiles")
    .select("id")
    .in("role", ["admin", "superadmin"]);

  if (staffError || !staff?.length) {
    return { error: staffError, count: 0 };
  }

  let count = 0;
  for (const row of staff) {
    const { error, skipped } = await createNotification(row.id, title, body, href, {
      actorUserId,
    });
    if (!error && !skipped) count += 1;
  }
  return { error: null, count };
}

export async function markNotificationsRead(
  userId: string,
  ids?: string[],
): Promise<{ error: Error | null; count: number }> {
  const supabase = await getDb();
  let query = supabase
    .from("philgen_notifications")
    .update({ read_at: new Date().toISOString() })
    .eq("user_id", userId)
    .is("read_at", null);

  if (ids?.length) {
    query = query.in("id", ids);
  }

  const { data, error } = await query.select("id");
  if (error) {
    return { error: new Error(error.message), count: 0 };
  }
  return { error: null, count: data?.length ?? 0 };
}
