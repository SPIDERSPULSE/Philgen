import { NextResponse } from "next/server";
import { apiError } from "@/lib/api-error";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { markNotificationsRead } from "@/lib/notifications";

const schema = z.object({
  ids: z.array(z.string().uuid()).optional(),
  all: z.boolean().optional(),
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json().catch(() => ({}));
    const parsed = schema.parse(body);

    if (!parsed.all && (!parsed.ids || parsed.ids.length === 0)) {
      return NextResponse.json(
        { error: "Provide ids or set all: true" },
        { status: 400 },
      );
    }

    const { error, count } = await markNotificationsRead(
      user.id,
      parsed.all ? undefined : parsed.ids,
    );

    if (error) {
      return apiError(error);
    }

    return NextResponse.json({ ok: true, count });
  } catch (err) {
    return apiError(err);
  }
}
