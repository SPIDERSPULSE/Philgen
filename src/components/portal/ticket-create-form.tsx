"use client";

import { usePortalReadOnly } from "@/components/portal/portal-shell";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function TicketCreateForm({
  projects,
}: {
  projects: { id: string; title: string }[];
}) {
  const readOnly = usePortalReadOnly();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (readOnly) {
      setStatus("Read-only while viewing as client.");
      return;
    }

    setLoading(true);
    setStatus("");
    const form = new FormData(e.currentTarget);
    const subject = String(form.get("subject")).trim();
    const projectRaw = String(form.get("project_id"));
    const project_id = projectRaw ? projectRaw : null;
    const body = String(form.get("body")).trim();
    if (!subject) {
      setStatus("Subject is required.");
      setLoading(false);
      return;
    }

    const res = await fetch("/api/tickets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, project_id, body }),
    });
    const data = (await res.json().catch(() => ({}))) as {
      error?: string;
      id?: string;
    };
    setLoading(false);
    if (!res.ok || !data.id) {
      setStatus(data.error || "Could not create ticket.");
      return;
    }
    router.push(`/portal/tickets/${data.id}`);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-line bg-white p-6">
      <h2 className="text-lg font-bold text-navy">New support ticket</h2>
      <div>
        <Label htmlFor="ticket-subject">Subject</Label>
        <Input id="ticket-subject" name="subject" required maxLength={200} />
      </div>
      {projects.length > 0 ? (
        <div>
          <Label htmlFor="ticket-project">Project (optional)</Label>
          <select
            id="ticket-project"
            name="project_id"
            className="mt-1 w-full rounded-md border border-line bg-white px-3 py-2 text-sm"
            defaultValue=""
          >
            <option value="">— None —</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
        </div>
      ) : null}
      <div>
        <Label htmlFor="ticket-body">Message</Label>
        <Textarea id="ticket-body" name="body" rows={4} placeholder="Describe the issue..." />
      </div>
      {status ? <p className="text-sm text-muted">{status}</p> : null}
      <Button type="submit" disabled={loading || readOnly}>
        {loading ? "Creating..." : "Create ticket"}
      </Button>
    </form>
  );
}
