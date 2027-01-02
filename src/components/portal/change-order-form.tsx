"use client";

import { usePortalReadOnly } from "@/components/portal/portal-shell";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ChangeOrderForm({ projectId }: { projectId: string }) {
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
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      return;
    }
    const title = String(form.get("title")).trim();
    const details = String(form.get("details")).trim();
    if (!title) {
      setStatus("Title is required.");
      setLoading(false);
      return;
    }
    const { error } = await supabase.from("philgen_change_orders").insert({
      project_id: projectId,
      user_id: user.id,
      title,
      details,
      status: "requested",
    });
    setLoading(false);
    if (error) {
      setStatus(error.message);
      return;
    }
    await fetch("/api/notifications/staff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Change order requested",
        body: title,
        href: `/admin/projects/${projectId}/report`,
      }),
    }).catch(() => null);
    formEl.reset();
    setStatus("Change order submitted. Philgen will review it.");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-xl border border-line bg-sand/40 p-4">
      <p className="text-sm font-semibold text-navy">Request a change order</p>
      <div>
        <Label htmlFor="co-title">Title</Label>
        <Input id="co-title" name="title" required maxLength={200} />
      </div>
      <div>
        <Label htmlFor="co-details">Details</Label>
        <Textarea id="co-details" name="details" rows={3} maxLength={5000} />
      </div>
      {status ? <p className="text-sm text-muted">{status}</p> : null}
      <Button type="submit" disabled={loading || readOnly}>
        {loading ? "Submitting..." : "Submit request"}
      </Button>
    </form>
  );
}