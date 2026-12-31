import { notFound, redirect } from "next/navigation";
import { z } from "zod";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { DeleteChatButton } from "@/components/admin/delete-chat-button";
import { MessageText } from "@/components/beryl/message-text";
import { CHAT_ENTITY, type ChatRow } from "@/lib/beryl/transcripts";
import { requireStaff } from "@/lib/staff";
import { createServiceClient } from "@/lib/supabase/server";

async function deleteChat(id: string) {
  "use server";
  const { user } = await requireStaff();
  if (!z.uuid().safeParse(id).success) return;
  const db = createServiceClient();
  const { error } = await db.from("philgen_activity_log").delete().eq("id", id).eq("entity", CHAT_ENTITY);
  if (error) throw new Error("Could not delete the chat");
  await db.from("philgen_activity_log").insert({
    user_id: user.id,
    action: "beryl.chat_deleted",
    entity: "beryl",
    entity_id: id,
    meta: {},
  });
  redirect("/admin/chats");
}

export default async function AdminChatPage({ params }: { params: Promise<{ id: string }> }) {
  const { db } = await requireStaff();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const { data } = await db
    .from("philgen_activity_log")
    .select("id, created_at, meta")
    .eq("id", id)
    .eq("entity", CHAT_ENTITY)
    .maybeSingle();
  if (!data) notFound();
  const chat = data as ChatRow;
  const outcome = chat.meta.outcome;

  return (
    <div>
      <AdminPageTitle
        title="Chat transcript"
        description={`Started ${new Date(chat.created_at).toLocaleString("en-KE", {
          dateStyle: "full",
          timeStyle: "short",
          timeZone: "Africa/Nairobi",
        })} on ${chat.meta.page}.${outcome ? ` Ended with ${outcome === "booking" ? "a booking" : "an enquiry"}.` : ""}`}
        actions={<DeleteChatButton action={deleteChat.bind(null, id)} />}
      />
      <div className="staff-beryl__log staff-beryl__log--read">
        {chat.meta.messages.map((m, i) => (
          <div key={i} className={`staff-beryl__msg${m.role === "user" ? " is-user" : ""}`}>
            <small>{m.role === "user" ? "Visitor" : "Beryl"}</small>
            {m.role === "user" ? <p>{m.content}</p> : <MessageText text={m.content} />}
          </div>
        ))}
      </div>
    </div>
  );
}
