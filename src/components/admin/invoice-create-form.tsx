"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function InvoiceCreateForm({ stripeConfigured = false }: { stripeConfigured?: boolean }) {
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
    const form = new FormData(e.currentTarget);
    const supabase = createClient();
    const { error: insertError } = await supabase.from("philgen_invoices").insert({
      amount: Number(form.get("amount") || 0),
      currency: String(form.get("currency") || "KES"),
      status: String(form.get("status") || "draft"),
      due_date: String(form.get("due_date") || "") || null,
      payment_note: String(form.get("payment_note") || ""),
    });
    setLoading(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }
    e.currentTarget.reset();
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