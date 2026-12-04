import { NextResponse } from "next/server";
import { z } from "zod";
import { clientIpFromRequest, rateLimit } from "@/lib/rate-limit";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import { notifyStaffAdmins } from "@/lib/notifications";
import { verifyTurnstileToken } from "@/lib/turnstile";

const schema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(320),
  phone: z.string().max(50).optional().default(""),
  service_interested: z.string().max(200),
  budget_range: z.string().max(100),
  message: z.string().min(1).max(10000),
  cf_turnstile_response: z.string().optional(),
  source: z.string().max(80).optional(),
});

export async function POST(request: Request) {
  try {
    const ip = clientIpFromRequest(request);
    const limited = rateLimit(`leads:${ip}`, 10, 10 * 60 * 1000);
    if (!limited.ok) {
      return NextResponse.json(
        { error: `Too many requests. Try again in ${limited.retryAfterSec}s.` },
        { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } },
      );
    }

    const body = await request.json();
    const parsed = schema.parse(body);

    // Authenticated portal users skip Turnstile; public forms must pass it when enabled.
    const sessionClient = await createClient();
    const {
      data: { user },
    } = await sessionClient.auth.getUser();
    const isAuthenticated = Boolean(user);

    if (!isAuthenticated) {
      const captcha = await verifyTurnstileToken(parsed.cf_turnstile_response);
      if (!captcha.ok) {
        return NextResponse.json(
          { error: captcha.error ?? "Security check failed" },
          { status: 400 },
        );
      }
    }

    // Public contact forms must use the service role: anon JWT inserts are
    // blocked by RLS on this shared Supabase project even with INSERT policies.
    const supabase = createServiceClient();

    const source =
      parsed.source?.trim() ||
      (isAuthenticated
        ? "portal"
        : parsed.message.trim().startsWith("[portal]")
          ? "portal"
          : "website");

    const { data: lead, error } = await supabase
      .from("philgen_leads")
      .insert({
        name: parsed.name.trim(),
        email: parsed.email.trim().toLowerCase(),
        phone: parsed.phone?.trim() ?? "",
        service_interested: parsed.service_interested,
        budget_range: parsed.budget_range,
        message: parsed.message.trim(),
        status: "new",
        internal_notes: "",
        source,
      })
      .select("id, name, service_interested")
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    if (lead?.id) {
      await notifyStaffAdmins(
        "New lead",
        `${lead.name} — ${lead.service_interested}`,
        "/admin/leads",
        user?.id ?? null,
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
