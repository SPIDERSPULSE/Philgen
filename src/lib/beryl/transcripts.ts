import { createHash } from "node:crypto";
import { createServiceClient } from "@/lib/supabase/server";

/** Chats are rows in the activity log with this entity. Only admins can read them. */
export const CHAT_ENTITY = "beryl_chat";
/** The privacy page states this period, so change both together. */
export const CHAT_RETENTION_MONTHS = 12;

export type ChatMessage = { role: "user" | "assistant"; content: string; at: string };
export type ChatMeta = {
  messages: ChatMessage[];
  page: string;
  updated_at: string;
  outcome?: "enquiry" | "booking";
};
export type ChatRow = { id: string; created_at: string; meta: ChatMeta };

/** The row ID is a hash, so an ID seen in the admin panel can't be used to add to a chat. */
function rowId(chatId: string) {
  const h = createHash("sha256").update(`beryl:${chatId}`).digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

/** Adds one question and its reply. A failure is logged and never reaches the visitor. */
export async function recordExchange(input: {
  chatId: string;
  page: string;
  question: string;
  reply: string;
  outcome?: ChatMeta["outcome"];
}) {
  try {
    const db = createServiceClient();
    const id = rowId(input.chatId);
    const now = new Date().toISOString();
    const { data } = await db.from("philgen_activity_log").select("meta").eq("id", id).maybeSingle();
    const old = data?.meta as ChatMeta | undefined;
    const meta: ChatMeta = {
      messages: [
        ...(old?.messages ?? []),
        { role: "user" as const, content: input.question, at: now },
        { role: "assistant" as const, content: input.reply, at: now },
      ].slice(-200),
      page: old?.page ?? input.page,
      updated_at: now,
      outcome: input.outcome ?? old?.outcome,
    };
    const { error } = old
      ? await db.from("philgen_activity_log").update({ meta }).eq("id", id)
      : await db
          .from("philgen_activity_log")
          .insert({ id, user_id: null, action: "beryl.chat", entity: CHAT_ENTITY, entity_id: id, meta });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("[beryl] could not record chat", err);
  }
}

export async function deleteOldChats() {
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - CHAT_RETENTION_MONTHS);
  const { error } = await createServiceClient()
    .from("philgen_activity_log")
    .delete()
    .eq("entity", CHAT_ENTITY)
    .lt("created_at", cutoff.toISOString());
  if (error) console.error("[beryl] could not delete old chats", error.message);
}
