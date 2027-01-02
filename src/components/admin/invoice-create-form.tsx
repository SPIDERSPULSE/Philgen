"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ClientOption = {
  id: string;
  label: string;
};

export function InvoiceCreateForm({
  stripeConfigured = false,
  clients = [],
}: {
  stripeConfigured?: boolean;
  clients?: ClientOption[];
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const paymentLinksNote = stripeConfigured
    ? "Stripe is configured. Use POST /api/invoices/[id]/checkout after saving."
    : "Payment links: configure STRIPE_SECRET_KEY";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const clientId = String(form.get("client_id") || "").trim();
    if (!clientId) {
      setLoading(false);
      setError("Select a client so the invoice appears in their portal.");
      return;
    }
    const supabase = createClient();
    const status = String(form.get("status") || "draft");
    const { data, error: insertError } = await supabase
      .from("philgen_invoices")
      .insert({
        amount: Number(form.get("amount") || 0),
        currency: String(form.get("currency") || "KES"),
        status,
        due_date: String(form.get("due_date") || "") || null,
        payment_note: String(form.get("payment_note") || ""),
        client_id: clientId,
        project_id: String(form.get("project_id") || "") || null,
      })
      .select("id")
      .maybeSingle();
    setLoading(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }

    if (data?.id && status === "sent") {
      await fetch("/api/notifications/client", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: clientId,
          title: "New invoice from Philgen",
          body: "An invoice is ready in your billing portal.",
          href: "/portal/billing",
        }),
      }).catch(() => null);
    }

    formEl.reset();
    router.refresh();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-3 rounded-2xl border border-line bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-bold">Create invoice</h2>
      <p className="text-xs text-muted">{paymentLinksNote}</p>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div>
        <Label htmlFor="client_id">Client (portal user)</Label>
        <select
          id="client_id"
          name="client_id"
          required
          className="h-11 w-full rounded-md border border-line px-3 text-sm"
          defaultValue=""
        >
          <option value="" disabled>
            Select client…
          </option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="project_id">Project id (optional)</Label>
        <Input id="project_id" name="project_id" placeholder="UUID if linked" />
      </div>
      <div>
        <Label htmlFor="amount">Amount</Label>
        <Input id="amount" name="amount" type="number" min={0} step="0.01" required />
      </div>
      <div>
        <Label htmlFor="currency">Currency</Label>
        <Input id="currency" name="currency" defaultValue="KES" />
      </div>
      <div>
        <Label htmlFor="status">Status</Label>
        <select id="status" name="status" className="h-11 w-full rounded-md border border-line px-3 text-sm">
          <option value="draft">draft</option>
          <option value="sent">sent</option>
          <option value="paid">paid</option>
          <option value="overdue">overdue</option>
          <option value="void">void</option>
        </select>
      </div>
      <div>
        <Label htmlFor="due_date">Due date</Label>
        <Input id="due_date" name="due_date" type="date" />
      </div>
      <div>
        <Label htmlFor="payment_note">Payment note</Label>
        <Input id="payment_note" name="payment_note" />
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Saving…" : "Create invoice"}
      </Button>
    </form>
  );
}
