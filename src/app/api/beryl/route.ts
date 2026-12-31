import { NextResponse } from "next/server";
import { z } from "zod";
import { createBeryl, streamBeryl } from "@/lib/beryl/agent";
import {
  CONVERTED_MARK,
  messagesSchema,
  sameOrigin,
  streamReply,
  toHistory,
} from "@/lib/beryl/http";
import { blockedLinkReply, containsLink } from "@/lib/beryl/links";
import type { BerylContext } from "@/lib/beryl/tools";
import { recordExchange } from "@/lib/beryl/transcripts";
import { campaignNote } from "@/lib/campaign";
import { clientIpFromRequest, rateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const maxDuration = 60;

const schema = z.object({
  chatId: z.uuid(),
  page: z
    .string()
    .max(200)
    .regex(/^\/[\w\-/]*$/)
    .catch("/"),
  messages: messagesSchema,
});

const unavailable = `Sorry, I can't answer right now. Please call ${siteConfig.phoneDisplay} or use the [contact form](/contact?intent=quote).`;

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const ip = clientIpFromRequest(request);
  const limited = rateLimit(`beryl:${ip}`, 30, 10 * 60 * 1000);
  if (!limited.ok) {
    return NextResponse.json(
      {
        error: `You've sent a lot of messages. Please wait a few minutes, or call ${siteConfig.phoneDisplay}.`,
      },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } },
    );
  }

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Please type a shorter message." }, { status: 400 });
  }

  const { messages, page, chatId } = parsed.data;
  const latest = messages.at(-1)!.content;
  if (containsLink(latest)) {
    const reply = blockedLinkReply(latest);
    return streamReply(
      async function* () {
        yield reply;
      },
      reply,
      async () => {
        await recordExchange({ chatId, page, question: latest, reply });
      },
    );
  }

  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    console.error("[beryl] GROQ_API_KEY is not set");
    return NextResponse.json({ error: unavailable }, { status: 503 });
  }

  const ctx: BerylContext = {
    ip,
    visitorText: messages
      .filter((m) => m.role === "user")
      .map((m) => m.content)
      .join("\n"),
    lastReply: messages.findLast((m) => m.role === "assistant")?.content ?? "",
    campaign: campaignNote(request),
  };
  const graph = createBeryl(apiKey, page, ctx);

  return streamReply(
    (signal) => streamBeryl(graph, toHistory(messages), signal),
    unavailable,
    async (reply) => {
      await recordExchange({
        chatId,
        page,
        question: messages.at(-1)!.content,
        reply,
        outcome: ctx.outcome,
      });
      return ctx.outcome ? CONVERTED_MARK : undefined;
    },
  );
}
