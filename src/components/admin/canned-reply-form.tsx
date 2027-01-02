"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type CannedReplyFormProps = {
  reply?: { id: string; title: string; body: string };
};

export function CannedReplyForm({ reply }: CannedReplyFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const payload = {
      title: String(form.get("title")).trim(),
      body: String(form.get("body")).trim(),
    };
    const supabase = createClient();

    const { error: saveError } = reply
      ? await supabase.from("philgen_canned_replies").update(payload).eq("id", reply.id)
      : await supabase.from("philgen_canned_replies").insert(payload);

    setLoading(false);
    if (saveError) {
      setError(saveError.message);
      return;
    }
    if (!reply) formEl.reset();
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-line bg-white p-5">
      <h2 className="text-lg font-bold">{reply ? "Edit reply" : "New canned reply"}</h2>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div>
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          name="title"
          required
          defaultValue={reply?.title}
          maxLength={200}
        />
      </div>
      <div>
        <Label htmlFor="body">Body</Label>
        <Textarea id="body" name="body" rows={5} required defaultValue={reply?.body} />
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Saving…" : reply ? "Update" : "Create"}
      </Button>
    </form>
  );
}