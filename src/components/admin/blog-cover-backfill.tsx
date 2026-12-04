"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { resolveBlogCoverImage } from "@/lib/blog-images";

type Row = { id: string; slug: string; cover_image: string | null };

export function BlogCoverBackfill({ posts }: { posts: Row[] }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function run() {
    setLoading(true);
    setMessage("");
    const supabase = createClient();
    let updated = 0;
    for (const post of posts) {
      const next = resolveBlogCoverImage(post.cover_image, post.slug);
      if (next === (post.cover_image || "").trim()) continue;
      const { error } = await supabase
        .from("philgen_blog_posts")
        .update({ cover_image: next })
        .eq("id", post.id);
      if (!error) updated += 1;
    }
    setLoading(false);
    setMessage(
      updated > 0
        ? `Updated ${updated} post cover image${updated === 1 ? "" : "s"}.`
        : "All listed posts already have usable cover images.",
    );
    router.refresh();
  }

  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold">Blog cover images</h2>
      <p className="mt-1 text-sm text-muted">
        Fill missing/invalid `cover_image` values with `/img/blog-1.jpg` … `/img/blog-3.jpg`.
      </p>
      <Button type="button" className="mt-3" disabled={loading} onClick={run}>
        {loading ? "Updating…" : "Ensure covers on all posts"}
      </Button>
      {message ? <p className="mt-2 text-sm text-green-700">{message}</p> : null}
    </div>
  );
}
