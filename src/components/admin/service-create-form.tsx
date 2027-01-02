"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function ServiceCreateForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const title = String(form.get("title"));
    const supabase = createClient();
    const { error: insertError } = await supabase.from("philgen_services").insert({
      title,
      slug: slugify(title),
      description: String(form.get("description") || ""),
      target_customer: String(form.get("target_customer") || ""),
      problem_solved: String(form.get("problem_solved") || ""),
      pricing_model: String(form.get("pricing_model") || ""),
      is_core: false,
      is_active: true,
      display_order: 50,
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
      className="space-y-3 rounded-2xl border border-line bg-white p-5"
    >
      <h2 className="text-lg font-bold">Add additional service</h2>
      <div>
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" required />
      </div>
      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" />
      </div>
      <div>
        <Label htmlFor="target_customer">Target customer</Label>
        <Input id="target_customer" name="target_customer" />
      </div>
      <div>
        <Label htmlFor="problem_solved">Problem solved</Label>
        <Input id="problem_solved" name="problem_solved" />
      </div>
      <div>
        <Label htmlFor="pricing_model">Pricing model</Label>
        <Input id="pricing_model" name="pricing_model" />
      </div>
      {error && <p className="text-sm text-orange">{error}</p>}
      <Button type="submit" disabled={loading}>
        {loading ? "Saving..." : "Add service"}
      </Button>
    </form>
  );
}
