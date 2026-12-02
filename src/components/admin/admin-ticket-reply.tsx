"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type CannedReply = { id: string; title: string; body: string };

export function AdminTicketReplyPanel({
  ticketId,
  cannedReplies,
}: {
  ticketId: string;
  cannedReplies: CannedReply[] | null;
}) {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const hasCanned = Boolean(cannedReplies && cannedReplies.length > 0);

  const picker = useMemo(() => cannedReplies ?? [], [cannedReplies]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true);
    setError("");
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setError("Not signed in");
      setLoading(false);
      return;
    }

    const { error: insertError } = await supabase.from("philgen_ticket_messages").insert({
      ticket_id: ticketId,
      sender_id: user.id,
      content: content.trim(),
      is_canned: false,
    });

    setLoading(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }
    setContent("");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-3 rounded-2xl border border-line bg-white p-5">
      <h2 className="text-lg font-bold">Staff reply</h2>
      {hasCanned ? (
        <div>
          <Label htmlFor="canned">Insert canned reply</Label>
          <select
            id="canned"
            className="mt-1 h-11 w-full rounded-md border border-line px-3 text-sm"
            defaultValue=""
            onChange={(e) => {
              const id = e.target.value;
              if (!id) return;
              const picked = picker.find((r) => r.id === id);
              if (picked) setContent((prev) => (prev ? `${prev}\n\n${picked.body}` : picked.body));
            }}
          >
            <option value="">Choose a snippet…</option>
            {picker.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </select>
        </div>
      ) : null}
      <div>
        <Label htmlFor="reply">Message</Label>
        <Textarea
          id="reply"
          name="reply"
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
      </div>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <Button type="submit" disabled={loading}>
        {loading ? "Sending…" : "Send reply"}
      </Button>
    </form>
  );
}