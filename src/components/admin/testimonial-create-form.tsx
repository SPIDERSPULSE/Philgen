"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function TestimonialCreateForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const supabase = createClient();
    await supabase.from("philgen_testimonials").insert({
      client_name: String(form.get("client_name")),
      quote: String(form.get("quote")),
      is_approved: form.get("is_approved") === "on",
    });
    setLoading(false);
    formEl.reset();
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-line bg-white p-5">
      <h2 className="text-lg font-bold">Add testimonial</h2>
      <div>
        <Label htmlFor="client_name">Client name</Label>
        <Input id="client_name" name="client_name" required />
      </div>
      <div>
        <Label htmlFor="quote">Quote</Label>
        <Textarea id="quote" name="quote" required />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="is_approved" defaultChecked /> Approved
      </label>
      <Button type="submit" disabled={loading}>
        {loading ? "Saving..." : "Add testimonial"}
      </Button>
    </form>
  );
}
