import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import { notifyStaffAdmins } from "@/lib/notifications";

const schema = z.object({
  subject: z.string().min(1).max(200),
  project_id: z.string().uuid().nullable().optional(),
  body: z.string().max(10000).optional().default(""),
});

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
    const supabase = createServiceClient();

    const { data: ticket, error } = await supabase
      .from("philgen_tickets")
      .insert({
        user_id: user.id,
        project_id: parsed.project_id ?? null,
        subject: parsed.subject.trim(),
        status: "open",
        priority: "normal",
      })
      .select("id, subject")
      .single();

    if (error || !ticket) {
      return NextResponse.json(
        { error: error?.message ?? "Could not create ticket" },
        { status: 400 },
      );
    }

    if (parsed.body?.trim()) {
      await supabase.from("philgen_ticket_messages").insert({
        ticket_id: ticket.id,
        sender_id: user.id,
        content: parsed.body.trim(),
      });
    }

    await notifyStaffAdmins(
      "New support ticket",
      ticket.subject,
      `/admin/tickets/${ticket.id}`,
      user.id,
    );

    return NextResponse.json({ ok: true, id: ticket.id });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
