import { NextResponse } from "next/server";
import { safeRelativePath } from "@/lib/safe-redirect";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const requestedNext = searchParams.get("next");

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      let next = safeRelativePath(requestedNext, "");
      if (!next) {
        next = "/portal";
        if (data.user) {
          const { data: profile } = await supabase
            .from("philgen_profiles")
            .select("role")
            .eq("id", data.user.id)
            .maybeSingle();
          if (profile?.role === "admin" || profile?.role === "superadmin") {
            next = "/admin";
          }
        }
      }
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth`);
}
