import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { notifyStaffAdmins } from "@/lib/notifications";

const schema = z.object({
  title: z.string().min(1).max(200),
  body: z.string().max(2000).optional().default(""),
  href: z.string().max(500).optional().default("/admin"),
});

/** Authenticated client → staff in-app notifications. */
export async function POST(request: Request) {
  try {
    const session = await createClient();
    const {
      data: { user },
    } = await session.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const parsed = schema.parse(await request.json());
    const { error, count } = await notifyStaffAdmins(
      parsed.title,
      parsed.body ?? "",
      parsed.href ?? "/admin",
      user.id,
    );

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ ok: true, count });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
