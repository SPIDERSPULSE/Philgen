"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

type PostRow = { id: string; title: string; slug: string; status: string; updated_at: string };

export function BlogBulkActions({ posts }: { posts: PostRow[] }) {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    if (selected.size === posts.length) setSelected(new Set());
    else setSelected(new Set(posts.map((p) => p.id)));
  }

  async function bulkUpdate(status: "published" | "archived") {
    if (selected.size === 0) return;
    setLoading(true);
    setError("");
    const supabase = createClient();
    const ids = [...selected];
    const payload =
      status === "published"
        ? { status, published_at: new Date().toISOString() }
        : { status };

    const { error: updateError } = await supabase
      .from("philgen_blog_posts")
      .update(payload)
      .in("id", ids);

    setLoading(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setSelected(new Set());
    router.refresh();
  }

  return (
    <div className="admin-card-list">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={selected.size === posts.length} onChange={toggleAll} />
          Select all
        </label>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={loading || selected.size === 0}
          onClick={() => bulkUpdate("published")}
        >
          Publish selected
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={loading || selected.size === 0}
          onClick={() => bulkUpdate("archived")}
        >
          Archive selected
        </Button>
      </div>
      {error ? <p className="mb-2 text-sm text-red-600">{error}</p> : null}
      {posts.map((post) => (
        <article key={post.id} className="admin-card-list__item flex gap-3">
          <input
            type="checkbox"
            className="mt-1"
            checked={selected.has(post.id)}
            onChange={() => toggle(post.id)}
            aria-label={`Select ${post.title}`}
          />
          <div>
            <h2 className="font-bold">{post.title}</h2>
            <p className="mt-1 text-xs text-muted">/{post.slug}</p>
            <p className="text-xs text-muted">
              {post.status} · updated {new Date(post.updated_at).toLocaleDateString()}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}