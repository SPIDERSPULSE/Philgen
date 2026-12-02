import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { IMPERSONATE_COOKIE } from "@/lib/portal-actor";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id: clientId } = await context.params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const { data: profile } = await supabase
    .from("philgen_profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  const isStaff =
    profile?.role === "admin" || profile?.role === "superadmin";
  if (!isStaff) {
    return NextResponse.redirect(new URL("/portal", request.url));
  }

  const url = new URL(request.url);
  const res = NextResponse.redirect(
    new URL("/portal?impersonate=1", url.origin),
  );
  res.cookies.set(IMPERSONATE_COOKIE, clientId, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: url.protocol === "https:",
    maxAge: 60 * 60 * 8,
  });
  return res;
}