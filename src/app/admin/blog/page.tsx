import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { BlogDraftForm } from "@/components/admin/blog-draft-form";
import { BlogBulkActions } from "@/components/admin/blog-bulk-actions";
import { BlogCoverBackfill } from "@/components/admin/blog-cover-backfill";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function AdminBlogPage() {
  const supabase = await createClient();
  const { data: posts, error } = await supabase
    .from("philgen_blog_posts")
    .select("id, title, slug, status, updated_at, cover_image")
    .order("updated_at", { ascending: false });

  return (
    <div>
      <AdminPageTitle
        title="Blog"
        description="Draft and publish construction insights."
        actions={
          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin/blog/calendar"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              Calendar
            </Link>
            <Link href="/admin/blog/new" className={cn(buttonVariants({ variant: "outline" }))}>
              Full editor
            </Link>
          </div>
        }
      />
      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-6">
        <BlogCoverBackfill
          posts={(posts || []).map((p) => ({
            id: p.id,
            slug: p.slug,
            cover_image: p.cover_image,
          }))}
        />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <BlogDraftForm compact />
        {posts && posts.length > 0 ? (
          <BlogBulkActions posts={posts} />
        ) : !error ? (
          <EmptyState title="No posts yet" />
        ) : null}
      </div>
    </div>
  );
}