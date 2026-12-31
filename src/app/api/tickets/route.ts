import { NextResponse } from "next/server";
import { apiError } from "@/lib/api-error";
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

    // The service client skips database rules, so check the project belongs to this client.
    if (parsed.project_id) {
      const { data: project } = await session
        .from("philgen_projects")
        .select("id")
        .eq("id", parsed.project_id)
        .eq("user_id", user.id)
        .maybeSingle();
      if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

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
      return apiError(error, "Could not create ticket");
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
    return apiError(err);
  }
}
