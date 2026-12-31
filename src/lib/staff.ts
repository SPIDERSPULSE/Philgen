import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/** The signed-in admin, or null. Checked once per request, on the server. */
export const getStaff = cache(async () => {
  const db = await createClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) return null;
  const { data: profile } = await db
    .from("philgen_profiles")
    .select("role, first_name")
    .eq("id", user.id)
    .maybeSingle();
  if (profile?.role !== "admin" && profile?.role !== "superadmin") return null;
  return { user, db, firstName: (profile.first_name as string | null) ?? "" };
});

/** For admin pages and actions: a second lock behind the middleware. */
export async function requireStaff() {
  const staff = await getStaff();
  if (!staff) redirect("/login?next=/admin");
  return staff;
}
