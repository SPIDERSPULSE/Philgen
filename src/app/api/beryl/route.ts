import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createBeryl, streamBeryl } from "@/lib/beryl/agent";
import { clientIpFromRequest, rateLimit } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const maxDuration = 60;

const HISTORY = 16;

const schema = z.object({
  page: z
    .string()
    .max(200)
    .regex(/^\/[\w\-/]*$/)
    .catch("/"),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(4000),
      }),
    )
    .min(1)
    .max(200),
});

const unavailable = `Sorry, I can't answer right now. Please call ${siteConfig.phoneDisplay} or use the [contact form](/contact?intent=quote).`;

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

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
  if (!parsed.success || parsed.data.messages.at(-1)?.role !== "user") {
    return NextResponse.json({ error: "Please type a shorter message." }, { status: 400 });
  }

  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    console.error("[beryl] GROQ_API_KEY is not set");
    return NextResponse.json({ error: unavailable }, { status: 503 });
  }

  const { messages, page } = parsed.data;
  const history = messages
    .slice(-HISTORY)
    .map((m) => (m.role === "user" ? new HumanMessage(m.content) : new AIMessage(m.content)));
  const graph = createBeryl(apiKey, page, {
    ip,
    visitorText: messages
      .filter((m) => m.role === "user")
      .map((m) => m.content)
      .join("\n"),
    lastReply: messages.findLast((m) => m.role === "assistant")?.content ?? "",
  });

  const abort = new AbortController();
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let wrote = false;
      try {
        for await (const text of streamBeryl(graph, history, abort.signal)) {
          wrote = true;
          controller.enqueue(encoder.encode(text));
        }
        if (!wrote) controller.enqueue(encoder.encode(unavailable));
      } catch (err) {
        if (abort.signal.aborted) return;
        console.error("[beryl] reply failed", err);
        controller.enqueue(encoder.encode(wrote ? `\n\n${unavailable}` : unavailable));
      }
      controller.close();
    },
    cancel() {
      abort.abort();
    },
  });

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}
