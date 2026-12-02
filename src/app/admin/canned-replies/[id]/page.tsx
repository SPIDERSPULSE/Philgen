import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { CannedReplyForm } from "@/components/admin/canned-reply-form";
import { QueryErrorBanner } from "@/components/ui/empty-state";

export default async function AdminCannedReplyEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: reply, error } = await supabase
    .from("philgen_canned_replies")
    .select("id, title, body")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return (
      <div>
        <AdminPageTitle title="Edit canned reply" />
        <QueryErrorBanner message={error.message} />
      </div>
    );
  }
  if (!reply) notFound();

  return (
    <div>
      <AdminPageTitle
        title="Edit canned reply"
        actions={
          <Link href="/admin/canned-replies" className="text-sm font-semibold underline">
            ← All replies
          </Link>
        }
      />
      <div className="mt-8 max-w-xl">
        <CannedReplyForm reply={reply} />
      </div>
    </div>
  );
}