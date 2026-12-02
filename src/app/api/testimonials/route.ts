import { NextResponse } from "next/server";
import { z } from "zod";
import { createServiceClient } from "@/lib/supabase/server";
import { siteConfig } from "@/lib/site";

const schema = z.object({
  client_name: z.string().min(1).max(200),
  quote: z.string().min(10).max(5000),
  rating: z.number().int().min(1).max(5).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.parse(body);
    const supabase = createServiceClient();

    const { error } = await supabase.from("philgen_testimonials").insert({
      client_name: parsed.client_name.trim(),
      quote: parsed.quote.trim(),
      rating: parsed.rating ?? null,
      is_approved: false,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          fallback: `Please email your testimonial to ${siteConfig.email} and we will verify it before publishing.`,
        },
        { status: 200 },
      );
    }

    return NextResponse.json({ ok: true, moderated: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}