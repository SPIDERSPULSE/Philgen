import { NextResponse } from "next/server";
import { z } from "zod";
import { clientIpFromRequest, rateLimit } from "@/lib/rate-limit";
import { notifyStaffAdmins } from "@/lib/notifications";
import { createServiceClient } from "@/lib/supabase/server";

const schema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(320),
  project_type: z.string().max(100),
  sqft: z.number().positive().max(500000),
  estimate_low: z.number().nonnegative(),
  estimate_high: z.number().nonnegative(),
});

export async function POST(request: Request) {
  try {
    const ip = clientIpFromRequest(request);
    const limited = rateLimit(`estimator:${ip}`, 10, 10 * 60 * 1000);
    if (!limited.ok) {
      return NextResponse.json(
        { error: `Too many requests. Try again in ${limited.retryAfterSec}s.` },
        { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } },
      );
    }

    const body = await request.json();
    const parsed = schema.parse(body);
    const supabase = createServiceClient();

    const message = [
      `Estimator: ${parsed.project_type}`,
      `Sq ft: ${parsed.sqft}`,
      `Range: KES ${Math.round(parsed.estimate_low)} – ${Math.round(parsed.estimate_high)}`,
    ].join("\n");

    const { data: lead, error } = await supabase
      .from("philgen_leads")
      .insert({
        name: parsed.name.trim(),
        email: parsed.email.trim().toLowerCase(),
        phone: "",
        service_interested: `estimator:${parsed.project_type}`,
        budget_range: `KES ${Math.round(parsed.estimate_low)} – ${Math.round(parsed.estimate_high)}`,
        message,
        status: "new",
        internal_notes: "",
        source: "estimator",
      })
      .select("id, name, service_interested")
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    if (lead?.id) {
      await notifyStaffAdmins(
        "New estimator lead",
        `${lead.name} — ${lead.service_interested}`,
        "/admin/leads",
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}