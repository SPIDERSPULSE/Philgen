import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import { createNotification, notifyStaffAdmins } from "@/lib/notifications";

const schema = z.object({
  content: z.string().min(1).max(10000),
  is_canned: z.boolean().optional().default(false),
});

type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  try {
    const { id: ticketId } = await params;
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

    const role = profile?.role ?? "client";
    const isStaff = role === "admin" || role === "superadmin";

    const body = await request.json();
    const parsed = schema.parse(body);
    const supabase = createServiceClient();

    const { data: ticket, error: ticketError } = await supabase
      .from("philgen_tickets")
      .select("id, user_id, subject")
      .eq("id", ticketId)
      .maybeSingle();

    if (ticketError || !ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
    }

    if (!isStaff && ticket.user_id !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { error: insertError } = await supabase
      .from("philgen_ticket_messages")
      .insert({
        ticket_id: ticketId,
        sender_id: user.id,
        content: parsed.content.trim(),
        is_canned: parsed.is_canned ?? false,
      });

    if (insertError) {
      return NextResponse.json({ error: insertError.message }, { status: 400 });
    }

    if (isStaff) {
      await createNotification(
        ticket.user_id,
        "Ticket reply from Philgen",
        ticket.subject,
        `/portal/tickets/${ticketId}`,
        { actorUserId: user.id },
      );
    } else {
      await notifyStaffAdmins(
        "Client ticket reply",
        ticket.subject,
        `/admin/tickets/${ticketId}`,
        user.id,
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
