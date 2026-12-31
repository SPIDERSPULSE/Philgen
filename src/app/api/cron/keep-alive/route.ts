import { NextResponse } from "next/server";
import { deleteOldChats } from "@/lib/beryl/transcripts";
import { createServiceClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

function authorized(request: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return false;
  const header = request.headers.get("authorization");
  if (header === `Bearer ${secret}`) return true;
  // Vercel Cron sends Authorization: Bearer <CRON_SECRET> when configured;
  // also allow ?secret= for manual / external schedulers.
  const url = new URL(request.url);
  return url.searchParams.get("secret") === secret;
}

/**
 * Keep Supabase Free projects from pausing: real DB read/write daily.
 * Registered in vercel.json as /api/cron/keep-alive.
 */
export async function GET(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const started = Date.now();
  const source =
    request.headers.get("x-vercel-cron") === "1" ? "vercel-cron" : "manual";

  try {
    const supabase = createServiceClient();
    const now = new Date().toISOString();

    // The privacy page promises chats are deleted after 12 months.
    await deleteOldChats();

    // Prefer SQL function (same path as pg_cron).
    const { data: rpcData, error: rpcError } = await supabase.rpc(
      "philgen_keepalive_ping",
      { p_source: source },
    );

    if (!rpcError && rpcData) {
      return NextResponse.json({
        ok: true,
        mode: "rpc",
        source,
        result: rpcData,
        ms: Date.now() - started,
      });
    }

    // Fallback: direct table upsert if function missing.
    const { data: existing, error: readError } = await supabase
      .from("philgen_keepalive")
      .select("id, ping_count")
      .eq("id", "default")
      .maybeSingle();

    if (!readError) {
      const nextCount = Number(existing?.ping_count ?? 0) + 1;
      const { error: writeError } = await supabase.from("philgen_keepalive").upsert(
        {
          id: "default",
          last_ping_at: now,
          ping_count: nextCount,
          last_source: source,
          updated_at: now,
        },
        { onConflict: "id" },
      );

      if (writeError) {
        return NextResponse.json(
          {
            ok: false,
            error: writeError.message,
            rpcError: rpcError?.message,
            ms: Date.now() - started,
          },
          { status: 500 },
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "keepalive-table",
        source,
        ping_count: nextCount,
        last_ping_at: now,
        ms: Date.now() - started,
      });
    }

    // Last resort: cheap catalog read so Free projects still get activity.
    const { error: fallbackError, count } = await supabase
      .from("philgen_profiles")
      .select("id", { count: "exact", head: true });

    if (fallbackError) {
      return NextResponse.json(
        {
          ok: false,
          error: fallbackError.message,
          rpcError: rpcError?.message,
          hint: "Apply supabase/migrations/20260303_philgen_keepalive*.sql",
          ms: Date.now() - started,
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "fallback-profiles",
      source,
      profiles: count ?? 0,
      last_ping_at: now,
      hint: "Apply supabase/migrations/20260303_philgen_keepalive*.sql",
      ms: Date.now() - started,
    });

  } catch (err) {
    const message = err instanceof Error ? err.message : "Keep-alive failed";
    return NextResponse.json(
      { ok: false, error: message, ms: Date.now() - started },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  return GET(request);
}
