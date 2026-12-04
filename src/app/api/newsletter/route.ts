import { NextResponse } from "next/server";
import { z } from "zod";
import { clientIpFromRequest, rateLimit } from "@/lib/rate-limit";
import { createServiceClient } from "@/lib/supabase/server";
import { notifyStaffAdmins } from "@/lib/notifications";

const schema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(320),
  phone: z.string().max(50).optional().default(""),
  timeline: z.string().max(100).optional().default(""),
  source: z.string().max(80).optional().default("exit-intent"),
});

export async function POST(request: Request) {
  try {
    const ip = clientIpFromRequest(request);
    const limited = rateLimit(`newsletter:${ip}`, 8, 10 * 60 * 1000);
    if (!limited.ok) {
      return NextResponse.json(
        { error: `Too many requests. Try again in ${limited.retryAfterSec}s.` },
        { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } },
      );
    }

    const body = await request.json();
    const parsed = schema.parse(body);
    const email = parsed.email.trim().toLowerCase();
    const name = parsed.name.trim();
    const phone = parsed.phone?.trim() ?? "";
    const timeline = parsed.timeline?.trim() || "Not specified";
    const source = parsed.source?.trim() || "exit-intent";
    const supabase = createServiceClient();

    const { error: subError } = await supabase
      .from("philgen_newsletter_subscribers")
      .insert({ email, source });
    if (subError && subError.code !== "23505") {
      return NextResponse.json({ error: subError.message }, { status: 400 });
    }

    const { data: lead, error } = await supabase
      .from("philgen_leads")
      .insert({
        name,
        email,
        phone,
        service_interested: "Build-ready planning pack",
        budget_range: timeline,
        message: `Mature lead via ${source}. Timeline: ${timeline}.`,
        status: "new",
        internal_notes: `newsletter:${source}`,
        source,
      })
      .select("id, name")
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    if (lead?.id) {
      await notifyStaffAdmins(
        "Newsletter / planning-pack lead",
        `${lead.name} — ${timeline}`,
        "/admin/leads",
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}