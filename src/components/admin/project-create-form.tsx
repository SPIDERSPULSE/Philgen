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

type ClientOption = { id: string; label: string };

export function ProjectCreateForm({ clients = [] }: { clients?: ClientOption[] }) {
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
    const userId = String(form.get("user_id") || "").trim() || null;
    const supabase = createClient();
    const { data, error: insertError } = await supabase
      .from("philgen_projects")
      .insert({
        title,
        slug: slugify(title) + "-" + Date.now().toString(36),
        client_name: String(form.get("client_name") || "Confidential"),
        scope: String(form.get("scope") || ""),
        role: String(form.get("role") || ""),
        outcome: String(form.get("outcome") || ""),
        project_type: String(form.get("project_type") || "general"),
        status: String(form.get("status") || "planning"),
        is_portfolio: form.get("is_portfolio") === "on",
        is_published: form.get("is_published") === "on",
        user_id: userId,
      })
      .select("id")
      .maybeSingle();
    setLoading(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }

    if (data?.id && userId) {
      await fetch("/api/notifications/client", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          title: "New project assigned",
          body: title,
          href: `/portal/projects/${data.id}`,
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
      <h2 className="text-lg font-bold">Create project</h2>
      <div>
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" required />
      </div>
      <div>
        <Label htmlFor="user_id">Portal client</Label>
        <select
          id="user_id"
          name="user_id"
          className="flex h-11 w-full rounded-md border border-line px-3 text-sm"
          defaultValue=""
        >
          <option value="">Unassigned (portfolio only)</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="client_name">Client display name</Label>
        <Input id="client_name" name="client_name" placeholder="Confidential" />
      </div>
      <div>
        <Label htmlFor="project_type">Type</Label>
        <select
          id="project_type"
          name="project_type"
          className="flex h-11 w-full rounded-md border border-line px-3 text-sm"
        >
          <option value="consultation">consultation</option>
          <option value="supervision">supervision</option>
          <option value="project-management">project-management</option>
          <option value="general">general</option>
        </select>
      </div>
      <div>
        <Label htmlFor="status">Status</Label>
        <select
          id="status"
          name="status"
          className="flex h-11 w-full rounded-md border border-line px-3 text-sm"
        >
          <option value="planning">planning</option>
          <option value="in_progress">in_progress</option>
          <option value="supervision">supervision</option>
          <option value="completed">completed</option>
        </select>
      </div>
      <div>
        <Label htmlFor="scope">Scope</Label>
        <Textarea id="scope" name="scope" />
      </div>
      <div>
        <Label htmlFor="role">Role</Label>
        <Input id="role" name="role" />
      </div>
      <div>
        <Label htmlFor="outcome">Outcome</Label>
        <Textarea id="outcome" name="outcome" />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="is_portfolio" /> Portfolio case study
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="is_published" /> Published
      </label>
      {error && <p className="text-sm text-orange">{error}</p>}
      <Button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create project"}
      </Button>
    </form>
  );
}
