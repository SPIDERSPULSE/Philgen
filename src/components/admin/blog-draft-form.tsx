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

export function BlogDraftForm({ compact }: { compact?: boolean }) {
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
    const slugInput = String(form.get("slug") || "");
    const supabase = createClient();
    const slug = slugInput || slugify(title);
    const coverInput = String(form.get("cover_image") || "").trim();
    const coverFallback =
      ["/img/blog-1.jpg", "/img/blog-2.jpg", "/img/blog-3.jpg"][
        Math.abs(slug.split("").reduce((a, c) => a + c.charCodeAt(0), 0)) % 3
      ]!;
    const { error: insertError } = await supabase.from("philgen_blog_posts").insert({
      title,
      slug,
      content: String(form.get("content") || ""),
      excerpt: String(form.get("excerpt") || ""),
      meta_title: String(form.get("meta_title") || title),
      meta_description: String(form.get("meta_description") || ""),
      focus_keyword: String(form.get("focus_keyword") || ""),
      cover_image: coverInput || coverFallback,
      status: String(form.get("status") || "draft"),
    });
    setLoading(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }
    if (!compact) {
      router.push("/admin/blog");
    } else {
      formEl.reset();
      router.refresh();
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-3 rounded-2xl border border-line bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-bold">{compact ? "Quick draft" : "New blog post"}</h2>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div>
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" required />
      </div>
      {!compact ? (
        <div>
          <Label htmlFor="slug">Slug</Label>
          <Input id="slug" name="slug" placeholder="auto-from-title" />
        </div>
      ) : (
        <input type="hidden" name="slug" value="" />
      )}
      <div>
        <Label htmlFor="excerpt">Excerpt</Label>
        <Textarea id="excerpt" name="excerpt" rows={2} />
      </div>
      <div>
        <Label htmlFor="cover_image">Cover image URL</Label>
        <Input
          id="cover_image"
          name="cover_image"
          placeholder="/img/blog-1.jpg (auto if empty)"
        />
      </div>
      <div>
        <Label htmlFor="content">Content</Label>
        <Textarea id="content" name="content" rows={compact ? 4 : 10} />
      </div>
      {!compact ? (
        <>
          <div>
            <Label htmlFor="meta_title">SEO title</Label>
            <Input id="meta_title" name="meta_title" />
          </div>
          <div>
            <Label htmlFor="meta_description">SEO description</Label>
            <Textarea id="meta_description" name="meta_description" rows={2} />
          </div>
          <div>
            <Label htmlFor="focus_keyword">Focus keyword</Label>
            <Input id="focus_keyword" name="focus_keyword" />
          </div>
        </>
      ) : null}
      <div>
        <Label htmlFor="status">Status</Label>
        <select id="status" name="status" className="h-11 w-full rounded-md border border-line px-3 text-sm">
          <option value="draft">draft</option>
          <option value="review">review</option>
          <option value="published">published</option>
        </select>
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Saving…" : "Save post"}
      </Button>
    </form>
  );
}