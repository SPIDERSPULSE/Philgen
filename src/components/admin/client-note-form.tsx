"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ClientNoteForm({ clientId }: { clientId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const { error: insertError } = await supabase
      .from("philgen_client_notes")
      .insert({
        client_id: clientId,
        author_id: user?.id ?? null,
        body: String(form.get("body")),
      });
    setLoading(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }
    formEl.reset();
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-2">
      <Label htmlFor="body">Add note</Label>
      <Textarea id="body" name="body" rows={3} required />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <Button type="submit" size="sm" disabled={loading}>
        {loading ? "Saving…" : "Add note"}
      </Button>
    </form>
  );
}