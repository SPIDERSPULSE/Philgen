import { NextResponse } from "next/server";
import { z } from "zod";
import { clientIpFromRequest, rateLimit } from "@/lib/rate-limit";
import { safeRelativePath } from "@/lib/safe-redirect";
import { createClient } from "@/lib/supabase/server";
import { notifyStaffAdmins } from "@/lib/notifications";

const schema = z.object({
  title: z.string().min(1).max(200),
  body: z.string().max(2000).optional().default(""),
  href: z.string().max(500).optional().default("/admin"),
});

/** Authenticated portal client → staff in-app notifications (rate-limited). */
export async function POST(request: Request) {
  try {
    const session = await createClient();
    const {
      data: { user },
    } = await session.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const ip = clientIpFromRequest(request);
    const limited = rateLimit(`staff-notify:${user.id}:${ip}`, 8, 10 * 60 * 1000);
    if (!limited.ok) {
      return NextResponse.json(
        { error: "Too many notifications. Try again shortly." },
        {
          status: 429,
          headers: { "Retry-After": String(limited.retryAfterSec) },
        },
      );
    }

    const parsed = schema.parse(await request.json());
    const href = safeRelativePath(parsed.href, "/admin");

    const { error, count } = await notifyStaffAdmins(
      parsed.title,
      parsed.body ?? "",
      href,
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
