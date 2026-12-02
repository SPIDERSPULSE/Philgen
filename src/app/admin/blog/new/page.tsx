import Link from "next/link";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { BlogDraftForm } from "@/components/admin/blog-draft-form";

export default function AdminBlogNewPage() {
  return (
    <div>
      <AdminPageTitle
        title="New blog post"
        description="Title, slug, content, SEO meta, and status."
        actions={
          <Link href="/admin/blog" className="text-sm font-semibold underline">
            ← Blog list
          </Link>
        }
      />
      <div className="mt-8 max-w-3xl">
        <BlogDraftForm />
      </div>
    </div>
  );
}