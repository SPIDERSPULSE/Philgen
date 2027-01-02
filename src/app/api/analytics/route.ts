import { NextResponse } from "next/server";
import { z } from "zod";
import { clientIpFromRequest, rateLimit } from "@/lib/rate-limit";
import { createServiceClient } from "@/lib/supabase/server";

const schema = z.object({
  path: z.string().min(1).max(300),
  referrer: z.string().max(300).optional().default(""),
  event: z.enum(["page_view"]).default("page_view"),
});

function referrerHost(value: string) {
  try {
    return new URL(value).host.slice(0, 120);
  } catch {
    return "";
  }
}

export async function POST(request: Request) {
  try {
    const ip = clientIpFromRequest(request);
    const limited = rateLimit(`analytics:${ip}`, 60, 10 * 60 * 1000);
    if (!limited.ok) {
      return NextResponse.json({ ok: false }, { status: 429 });
    }

    const parsed = schema.parse(JSON.parse(await request.text()));
    // Query strings can carry tokens or personal details, so only the path is stored.
    const path = parsed.path.startsWith("/") ? parsed.path.split(/[?#]/)[0] || "/" : "/";
    if (path.startsWith("/admin") || path.startsWith("/portal") || path.startsWith("/api")) {
      return NextResponse.json({ ok: true });
    }

    const supabase = createServiceClient();
    const { error } = await supabase.from("philgen_page_events").insert({
      path: path.slice(0, 300),
      referrer_host: referrerHost(parsed.referrer),
      event_name: parsed.event,
    });
    if (error) {
      return NextResponse.json({ ok: false }, { status: 503 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
