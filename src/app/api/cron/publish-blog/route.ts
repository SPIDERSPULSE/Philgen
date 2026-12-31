import { NextResponse } from "next/server";
import { PLACEHOLDER_PATTERN } from "@/lib/blog-status";
import { createServiceClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function authorized(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const header = request.headers.get("authorization");
  if (header === `Bearer ${secret}`) return true;
  const url = new URL(request.url);
  return url.searchParams.get("secret") === secret;
}

/** Publish scheduled blog posts whose scheduled_for is due. */
export async function GET(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = createServiceClient();
    const now = new Date().toISOString();

    const { data: due, error: selectError } = await supabase
      .from("philgen_blog_posts")
      .select("id, slug, title")
      .eq("status", "scheduled")
      .lte("scheduled_for", now)
      // Unwritten drafts stay hidden until someone fills them in.
      .not("content", "ilike", PLACEHOLDER_PATTERN)
      .limit(50);

    if (selectError) {
      return NextResponse.json({ error: selectError.message }, { status: 500 });
    }

    if (!due?.length) {
      return NextResponse.json({ ok: true, published: 0 });
    }

    const ids = due.map((row) => row.id);
    const { error: updateError } = await supabase
      .from("philgen_blog_posts")
      .update({ status: "published", published_at: now })
      .in("id", ids);

    if (updateError) {
      return NextResponse.json({ error: updateError.message }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      published: ids.length,
      posts: due.map((row) => ({ id: row.id, slug: row.slug, title: row.title })),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Cron failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  return GET(request);
}