"use client";

import { usePortalReadOnly } from "@/components/portal/portal-shell";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function MessageComposer({ projectId }: { projectId: string }) {
  const readOnly = usePortalReadOnly();
  const router = useRouter();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (readOnly) {
      setStatus("Read-only while viewing as client.");
      return;
    }

    if (!content.trim()) return;
    setLoading(true);
    setStatus("");
    const res = await fetch(`/api/projects/${projectId}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: content.trim() }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    setLoading(false);
    if (!res.ok) {
      setStatus(data.error || "Could not send message.");
      return;
    }
    setContent("");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write a message to Philgen..."
      />
      {status ? <p className="text-sm text-muted">{status}</p> : null}
      <Button type="submit" disabled={loading || readOnly}>
        {loading ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}
