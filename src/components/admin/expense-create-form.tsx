"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ExpenseCreateForm() {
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
    const { error: insertError } = await supabase.from("philgen_expenses").insert({
      amount: Number(form.get("amount")),
      category: String(form.get("category") || "materials"),
      note: String(form.get("note") || ""),
      expense_date: String(form.get("expense_date") || new Date().toISOString().slice(0, 10)),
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
      <h2 className="text-lg font-bold">Log expense</h2>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div>
        <Label htmlFor="amount">Amount</Label>
        <Input id="amount" name="amount" type="number" min={0} step="0.01" required />
      </div>
      <div>
        <Label htmlFor="category">Category</Label>
        <Input id="category" name="category" defaultValue="materials" />
      </div>
      <div>
        <Label htmlFor="expense_date">Date</Label>
        <Input
          id="expense_date"
          name="expense_date"
          type="date"
          defaultValue={new Date().toISOString().slice(0, 10)}
        />
      </div>
      <div>
        <Label htmlFor="note">Note</Label>
        <Input id="note" name="note" />
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Saving…" : "Add expense"}
      </Button>
    </form>
  );
}