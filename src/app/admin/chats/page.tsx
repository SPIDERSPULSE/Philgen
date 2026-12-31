import Link from "next/link";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";
import { CHAT_ENTITY, CHAT_RETENTION_MONTHS, type ChatRow } from "@/lib/beryl/transcripts";
import { requireStaff } from "@/lib/staff";

const PER_PAGE = 30;

export default async function AdminChatsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { db } = await requireStaff();
  const page = Math.max(1, Math.floor(Number((await searchParams).page)) || 1);
  const { data, error, count } = await db
    .from("philgen_activity_log")
    .select("id, created_at, meta", { count: "exact" })
    .eq("entity", CHAT_ENTITY)
    .order("created_at", { ascending: false })
    .range((page - 1) * PER_PAGE, page * PER_PAGE - 1);
  const chats = (data ?? []) as ChatRow[];
  const pages = Math.ceil((count ?? 0) / PER_PAGE);

  return (
    <div>
      <AdminPageTitle
        title="Beryl chats"
        description={`Every website conversation with Beryl. Chats are deleted after ${CHAT_RETENTION_MONTHS} months.`}
      />
      {error ? <QueryErrorBanner message={error.message} /> : null}
      {chats.length ? (
        <ul className="admin-rows mt-6">
          {chats.map((c) => {
            const messages = c.meta?.messages ?? [];
            return (
              <li key={c.id}>
                <Link href={`/admin/chats/${c.id}`}>
                  <strong>{messages[0]?.content.slice(0, 120) || "Empty chat"}</strong>
                  <span>
                    {new Date(c.created_at).toLocaleString("en-KE", {
                      dateStyle: "medium",
                      timeStyle: "short",
                      timeZone: "Africa/Nairobi",
                    })}
                    , {messages.length} messages, started on {c.meta?.page ?? "/"}
                  </span>
                  {c.meta?.outcome ? <Badge>{c.meta.outcome}</Badge> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : !error ? (
        <div className="mt-8">
          <EmptyState title="No chats yet" description="Conversations appear here as soon as visitors talk to Beryl." />
        </div>
      ) : null}
      {pages > 1 ? (
        <nav className="mt-6 flex items-center gap-3" aria-label="Pages">
          {page > 1 ? (
            <Link className={buttonVariants({ variant: "outline", size: "sm" })} href={`/admin/chats?page=${page - 1}`}>
              Newer
            </Link>
          ) : null}
          <span className="text-sm text-muted">
            Page {page} of {pages}
          </span>
          {page < pages ? (
            <Link className={buttonVariants({ variant: "outline", size: "sm" })} href={`/admin/chats?page=${page + 1}`}>
              Older
            </Link>
          ) : null}
        </nav>
      ) : null}
    </div>
  );
}
