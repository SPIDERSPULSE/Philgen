"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function VendorCreateForm() {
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
    const { error: insertError } = await supabase.from("philgen_vendors").insert({
      name: String(form.get("name")),
      trade: String(form.get("trade") || ""),
      phone: String(form.get("phone") || ""),
      email: String(form.get("email") || ""),
      notes: String(form.get("notes") || ""),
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
      <h2 className="text-lg font-bold">Add vendor</h2>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div>
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" required />
      </div>
      <div>
        <Label htmlFor="trade">Trade</Label>
        <Input id="trade" name="trade" />
      </div>
      <div>
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" name="phone" />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" />
      </div>
      <div>
        <Label htmlFor="notes">Notes</Label>
        <Input id="notes" name="notes" />
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Saving…" : "Save vendor"}
      </Button>
    </form>
  );
}