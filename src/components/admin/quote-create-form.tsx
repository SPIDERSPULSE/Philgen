"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function QuoteCreateForm() {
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
    const { error: insertError } = await supabase.from("philgen_quotes").insert({
      title: String(form.get("title") || "Estimate"),
      status: String(form.get("status") || "draft"),
      total: Number(form.get("total") || 0),
      tax_rate: Number(form.get("tax_rate") || 0),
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
    <form
      onSubmit={onSubmit}
      className="space-y-3 rounded-2xl border border-line bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-bold">Create quote</h2>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div>
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" required />
      </div>
      <div>
        <Label htmlFor="total">Total</Label>
        <Input id="total" name="total" type="number" min={0} step="0.01" />
      </div>
      <div>
        <Label htmlFor="tax_rate">Tax rate (%)</Label>
        <Input id="tax_rate" name="tax_rate" type="number" min={0} step="0.01" />
      </div>
      <div>
        <Label htmlFor="status">Status</Label>
        <select id="status" name="status" className="h-11 w-full rounded-md border border-line px-3 text-sm">
          <option value="draft">draft</option>
          <option value="sent">sent</option>
          <option value="accepted">accepted</option>
          <option value="rejected">rejected</option>
        </select>
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Saving…" : "Create quote"}
      </Button>
    </form>
  );
}