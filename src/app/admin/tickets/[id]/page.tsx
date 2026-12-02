import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { QueryErrorBanner } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { AdminTicketReplyPanel } from "@/components/admin/admin-ticket-reply";

export default async function AdminTicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: ticket, error } = await supabase
    .from("philgen_tickets")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return (
      <div>
        <AdminPageTitle title="Ticket" />
        <QueryErrorBanner message={error.message} />
      </div>
    );
  }

  if (!ticket) notFound();

  const { data: messages, error: msgError } = await supabase
    .from("philgen_ticket_messages")
    .select("id, content, created_at, sender_id")
    .eq("ticket_id", id)
    .order("created_at", { ascending: true });

  const cannedRes = await supabase
    .from("philgen_canned_replies")
    .select("id, title, body")
    .order("title", { ascending: true });
  const cannedReplies = cannedRes.error ? null : (cannedRes.data ?? []);

  return (
    <div>
      <AdminPageTitle
        title={ticket.subject}
        description={`Opened ${new Date(ticket.created_at).toLocaleString()}`}
        actions={
          <Link href="/admin/tickets" className="text-sm font-semibold underline">
            ← Tickets
          </Link>
        }
      />

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge>{ticket.status}</Badge>
        <Badge>{ticket.priority}</Badge>
        <span className="text-sm text-muted">SLA {ticket.sla_hours}h</span>
      </div>

      {msgError ? <QueryErrorBanner message={msgError.message} /> : null}

      <ul className="mt-8 space-y-3">
        {messages && messages.length > 0 ? (
          messages.map((m) => (
            <li key={m.id} className="rounded-xl border border-line bg-white p-4 text-sm">
              <p>{m.content}</p>
              <p className="mt-2 text-xs text-muted">
                {new Date(m.created_at).toLocaleString()}
              </p>
            </li>
          ))
        ) : (
          <li className="text-sm text-muted">No messages on this ticket yet.</li>
        )}
      </ul>

      <AdminTicketReplyPanel ticketId={id} cannedReplies={cannedReplies} />
    </div>
  );
}