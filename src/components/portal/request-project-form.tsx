"use client";

import { usePortalReadOnly } from "@/components/portal/portal-shell";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function RequestProjectForm({
  defaults,
}: {
  defaults: { name: string; email: string; phone: string };
}) {
  const readOnly = usePortalReadOnly();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [done, setDone] = useState(false);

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
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: String(form.get("name")).trim(),
        email: String(form.get("email")).trim().toLowerCase(),
        phone: String(form.get("phone")).trim(),
        service_interested: String(form.get("service_interested")).trim(),
        budget_range: String(form.get("budget_range")).trim(),
        message: `[portal] ${String(form.get("message")).trim()}`,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    setLoading(false);
    if (!res.ok) {
      setStatus(data.error || "Could not submit request.");
      return;
    }
    setDone(true);
    formEl.reset();
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-line bg-white p-8 text-sm text-muted">
        Thanks — your request is with the Philgen team. We will follow up by email.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-line bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="rp-name">Name</Label>
          <Input id="rp-name" name="name" required defaultValue={defaults.name} maxLength={200} />
        </div>
        <div>
          <Label htmlFor="rp-email">Email</Label>
          <Input id="rp-email" name="email" type="email" required defaultValue={defaults.email} />
        </div>
      </div>
      <div>
        <Label htmlFor="rp-phone">Phone</Label>
        <Input id="rp-phone" name="phone" defaultValue={defaults.phone} maxLength={50} />
      </div>
      <div>
        <Label htmlFor="rp-service">Service interested</Label>
        <Input id="rp-service" name="service_interested" required maxLength={200} />
      </div>
      <div>
        <Label htmlFor="rp-budget">Budget range</Label>
        <Input id="rp-budget" name="budget_range" required maxLength={100} />
      </div>
      <div>
        <Label htmlFor="rp-message">Project brief</Label>
        <Textarea id="rp-message" name="message" required rows={5} maxLength={10000} />
      </div>
      {status ? <p className="text-sm text-muted">{status}</p> : null}
      <Button type="submit" disabled={loading || readOnly}>
        {loading ? "Sending..." : "Submit request"}
      </Button>
    </form>
  );
}