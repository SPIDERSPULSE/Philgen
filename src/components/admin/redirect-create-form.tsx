"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function RedirectCreateForm() {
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
    const { error: insertError } = await supabase.from("philgen_redirects").insert({
      from_path: String(form.get("from_path")),
      to_path: String(form.get("to_path")),
      permanent: form.get("permanent") === "on",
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
      <h2 className="text-lg font-bold">Add redirect</h2>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div>
        <Label htmlFor="from_path">From path</Label>
        <Input id="from_path" name="from_path" placeholder="/old-page" required />
      </div>
      <div>
        <Label htmlFor="to_path">To path</Label>
        <Input id="to_path" name="to_path" placeholder="/new-page" required />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="permanent" defaultChecked />
        Permanent (301)
      </label>
      <Button type="submit" disabled={loading}>
        {loading ? "Saving…" : "Save redirect"}
      </Button>
    </form>
  );
}