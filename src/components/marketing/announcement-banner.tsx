import { createPublicClient } from "@/lib/supabase/public";

export async function AnnouncementBanner() {
  const supabase = createPublicClient();
  const { data: rows } = await supabase
    .from("philgen_announcements")
    .select("id, message, starts_at, ends_at")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(5);

  const now = Date.now();
  const active = (rows ?? []).filter((row) => {
    const start = row.starts_at ? new Date(row.starts_at).getTime() : null;
    const end = row.ends_at ? new Date(row.ends_at).getTime() : null;
    if (start !== null && now < start) return false;
    if (end !== null && now > end) return false;
    return true;
  });

  if (active.length === 0) {
    return null;
  }

  const message = active[0]!.message;

  return (
    <div className="philgen-announcement" role="status" data-header="dark">
      <div className="container-fluid">
        <p>{message}</p>
      </div>
    </div>
  );
}