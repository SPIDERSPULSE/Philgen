import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

const IMPERSONATE_COOKIE = "philgen_impersonate";

export type PortalActor = {
  authUserId: string;
  clientUserId: string;
  impersonating: boolean;
  readOnly: boolean;
};

export async function getPortalActor(): Promise<PortalActor | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const cookieStore = await cookies();
  const impersonateId = cookieStore.get(IMPERSONATE_COOKIE)?.value?.trim();

  if (impersonateId && impersonateId !== user.id) {
    const { data: staffProfile } = await supabase
      .from("philgen_profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    const isStaff =
      staffProfile?.role === "admin" || staffProfile?.role === "superadmin";

    if (isStaff) {
      return {
        authUserId: user.id,
        clientUserId: impersonateId,
        impersonating: true,
        readOnly: true,
      };
    }
  }

  return {
    authUserId: user.id,
    clientUserId: user.id,
    impersonating: false,
    readOnly: false,
  };
}

export { IMPERSONATE_COOKIE };