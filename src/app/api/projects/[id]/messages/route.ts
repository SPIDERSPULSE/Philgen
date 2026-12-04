import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import { createNotification, notifyStaffAdmins } from "@/lib/notifications";

const schema = z.object({
  content: z.string().min(1).max(10000),
});

type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  try {
    const { id: projectId } = await params;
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

    const parsed = schema.parse(await request.json());
    const supabase = createServiceClient();

    const { data: project, error: projectError } = await supabase
      .from("philgen_projects")
      .select("id, title, user_id")
      .eq("id", projectId)
      .maybeSingle();

    if (projectError || !project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    if (!isStaff && project.user_id !== user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { error: insertError } = await supabase.from("philgen_messages").insert({
      project_id: projectId,
      sender_id: user.id,
      content: parsed.content.trim(),
    });

    if (insertError) {
      return NextResponse.json({ error: insertError.message }, { status: 400 });
    }

    if (isStaff && project.user_id) {
      await createNotification(
        project.user_id,
        "New project message",
        project.title,
        `/portal/projects/${projectId}`,
        { actorUserId: user.id },
      );
    } else {
      await notifyStaffAdmins(
        "Client project message",
        project.title,
        `/admin/projects/${projectId}/report`,
        user.id,
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
