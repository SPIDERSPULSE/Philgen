import { AIMessage, HumanMessage, type BaseMessage } from "@langchain/core/messages";
import { z } from "zod";
import { withoutLinks } from "@/lib/beryl/links";

/** Added after the reply when an enquiry or booking was sent, so the page can count it. */
export const CONVERTED_MARK = "\u0003";

const HISTORY = 16;

export const messagesSchema = z
  .array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string().trim().min(1).max(4000),
    }),
  )
  .min(1)
  .max(200)
  .refine((m) => m.at(-1)?.role === "user");

export type ChatTurn = z.infer<typeof messagesSchema>[number];

export function toHistory(messages: ChatTurn[]): BaseMessage[] {
  return messages
    .slice(-HISTORY)
    .map((m) =>
      m.role === "user" ? new HumanMessage(withoutLinks(m.content)) : new AIMessage(withoutLinks(m.content)),
    );
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

/** Streams a reply as plain text. `onDone` runs before the response closes. */
export function streamReply(
  run: (signal: AbortSignal) => AsyncGenerator<string>,
  fallback: string,
  onDone?: (reply: string) => Promise<string | void>,
) {
  const abort = new AbortController();
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let reply = "";
      const send = (text: string) => {
        reply += text;
        if (!abort.signal.aborted) controller.enqueue(encoder.encode(text));
      };
      try {
        for await (const text of run(abort.signal)) send(text);
        if (!reply) send(fallback);
      } catch (err) {
        if (!abort.signal.aborted) {
          console.error("[beryl] reply failed", err);
          send(reply ? `\n\n${fallback}` : fallback);
        }
      }
      const tail = await onDone?.(reply || "(The visitor left before the reply.)");
      if (abort.signal.aborted) return;
      if (tail) controller.enqueue(encoder.encode(tail));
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
