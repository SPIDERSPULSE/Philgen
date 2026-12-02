import { createClient, createServiceClient } from "@/lib/supabase/server";

type Db = Awaited<ReturnType<typeof createClient>>;

async function getNotificationDb(): Promise<Db> {
  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return createServiceClient() as unknown as Db;
  }
  return createClient();
}

export async function createNotification(
  userId: string,
  title: string,
  body: string,
  href = "",
  options?: { actorUserId?: string | null },
) {
  const supabase = await getNotificationDb();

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

  return { error, id: data?.id };
}

export async function notifyStaffAdmins(
  title: string,
  body: string,
  href = "",
  actorUserId?: string | null,
) {
  const supabase = await getNotificationDb();
  const { data: staff, error: staffError } = await supabase
    .from("philgen_profiles")
    .select("id")
    .in("role", ["admin", "superadmin"]);

  if (staffError || !staff?.length) {
    return { error: staffError, count: 0 };
  }

  let count = 0;
  for (const row of staff) {
    const { error } = await createNotification(row.id, title, body, href, {
      actorUserId,
    });
    if (!error) count += 1;
  }
  return { error: null, count };
}