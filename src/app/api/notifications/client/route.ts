import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createNotification } from "@/lib/notifications";

const schema = z.object({
  userId: z.string().uuid(),
  title: z.string().min(1).max(200),
  body: z.string().max(2000).optional().default(""),
  href: z.string().max(500).optional().default(""),
});

/** Staff-only helper to push an in-app notification to a client. */
export async function POST(request: Request) {
  try {
    const session = await createClient();
    const {
      data: { user },
    } = await session.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: profile } = await session
      .from("philgen_profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();
    const role = profile?.role ?? "";
    if (role !== "admin" && role !== "superadmin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const parsed = schema.parse(await request.json());
    const { error, id, skipped } = await createNotification(
      parsed.userId,
      parsed.title,
      parsed.body ?? "",
      parsed.href ?? "",
      { actorUserId: user.id },
    );

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ ok: true, id, skipped: Boolean(skipped) });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
