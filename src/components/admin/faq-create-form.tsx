"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function FaqCreateForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const supabase = createClient();
    await supabase.from("philgen_faqs").insert({
      question: String(form.get("question")),
      answer: String(form.get("answer")),
      is_published: true,
      display_order: 50,
    });
    setLoading(false);
    formEl.reset();
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-2xl border border-line bg-white p-5">
      <h2 className="text-lg font-bold">Add FAQ</h2>
      <div>
        <Label htmlFor="question">Question</Label>
        <Input id="question" name="question" required />
      </div>
      <div>
        <Label htmlFor="answer">Answer</Label>
        <Textarea id="answer" name="answer" required />
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Saving..." : "Add FAQ"}
      </Button>
    </form>
  );
}
