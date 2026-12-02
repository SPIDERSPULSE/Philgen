import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const CANONICAL_HOST = "philgen.vercel.app";
const TYPO_HOSTS = new Set(["phillgen.vercel.app", "www.phillgen.vercel.app"]);

export async function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase() ?? "";

  // Typo preview host → canonical philgen with a short welcome interstitial.
  if (TYPO_HOSTS.has(host)) {
    const path = request.nextUrl.pathname;
    if (path !== "/redirected") {
      const url = request.nextUrl.clone();
      const destination = `https://${CANONICAL_HOST}${path}${request.nextUrl.search}`;
      url.pathname = "/redirected";
      url.search = "";
      url.searchParams.set("to", destination);
      return NextResponse.rewrite(url);
    }
  }

  return updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
