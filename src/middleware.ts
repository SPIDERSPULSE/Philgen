import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const CANONICAL_HOST = "philgen.vercel.app";
const TYPO_HOSTS = new Set(["phillgen.vercel.app", "www.phillgen.vercel.app"]);

export async function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase() ?? "";

  // Typo host (phillgen) → canonical philgen welcome interstitial, then onward.
  if (TYPO_HOSTS.has(host)) {
    const destination = `https://${CANONICAL_HOST}${request.nextUrl.pathname}${request.nextUrl.search}`;
    const welcome = new URL(`https://${CANONICAL_HOST}/redirected`);
    welcome.searchParams.set("to", destination);
    return NextResponse.redirect(welcome, 307);
  }

  return updateSession(request);
}

export const config = {
  matcher: [
    // Private areas are always checked, even for paths that look like image files.
    "/admin/:path*",
    "/portal/:path*",
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff2|txt|xml|webmanifest)$).*)",
  ],
};
