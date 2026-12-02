import { NextResponse } from "next/server";
import { IMPERSONATE_COOKIE } from "@/lib/portal-actor";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const res = NextResponse.redirect(new URL("/admin/clients", url.origin));
  res.cookies.set(IMPERSONATE_COOKIE, "", {
    path: "/",
    maxAge: 0,
  });
  return res;
}