import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { CannedReplyForm } from "@/components/admin/canned-reply-form";
import { CannedReplyDeleteButton } from "@/components/admin/canned-reply-list";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";

export default async function AdminCannedRepliesPage() {
  const supabase = await createClient();
  const { data: replies, error } = await supabase
    .from("philgen_canned_replies")
    .select("id, title, body, created_at")
    .order("created_at", { ascending: false });

  return (
    <div>
      <AdminPageTitle
        title="Canned replies"
        description="Reusable support snippets for tickets."
      />
      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <CannedReplyForm />
        <div className="admin-card-list">
          {replies && replies.length > 0 ? (
            replies.map((reply) => (
              <article key={reply.id} className="admin-card-list__item space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-bold">{reply.title}</h2>
                  <div className="flex gap-2">
                    <Link
                      href={`/admin/canned-replies/${reply.id}`}
                      className="text-sm font-semibold text-navy underline"
                    >
                      Edit
                    </Link>
                    <CannedReplyDeleteButton id={reply.id} />
                  </div>
                </div>
                <p className="text-sm text-muted line-clamp-3">{reply.body}</p>
              </article>
            ))
          ) : !error ? (
            <EmptyState title="No canned replies yet" />
          ) : null}
        </div>
      </div>
    </div>
  );
}