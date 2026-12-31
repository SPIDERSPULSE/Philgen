import { NextResponse } from "next/server";
import { z } from "zod";
import { streamBeryl } from "@/lib/beryl/agent";
import { messagesSchema, sameOrigin, streamReply, toHistory } from "@/lib/beryl/http";
import { blockedLinkReply, containsLink } from "@/lib/beryl/links";
import { createStaffBeryl } from "@/lib/beryl/staff-agent";
import { rateLimit } from "@/lib/rate-limit";
import { getStaff } from "@/lib/staff";

export const runtime = "nodejs";
export const maxDuration = 60;

const schema = z.object({ messages: messagesSchema });

export async function POST(request: Request) {
  const staff = sameOrigin(request) ? await getStaff() : null;
  if (!staff) return NextResponse.json({ error: "Staff only." }, { status: 403 });
  if (!rateLimit(`beryl-staff:${staff.user.id}`, 40, 10 * 60 * 1000).ok) {
    return NextResponse.json({ error: "Please wait a few minutes and try again." }, { status: 429 });
  }
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Please type a shorter message." }, { status: 400 });
  }
  const latest = parsed.data.messages.at(-1)!.content;
  if (containsLink(latest)) {
    const reply = blockedLinkReply(latest);
    return streamReply(async function* () {
      yield reply;
    }, reply);
  }

  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json({ error: "Beryl needs GROQ_API_KEY to be set on the server." }, { status: 503 });
  }

  const graph = createStaffBeryl(apiKey, staff.db, staff.firstName);
  return streamReply(
    (signal) => streamBeryl(graph, toHistory(parsed.data.messages), signal),
    "I can't answer right now, most likely because the daily AI limit was reached. The dashboard has the same numbers.",
  );
}
