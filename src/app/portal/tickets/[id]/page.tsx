import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { TicketMessageComposer } from "@/components/portal/ticket-message-composer";

type Props = { params: Promise<{ id: string }> };

export default async function PortalTicketDetailPage({ params }: Props) {
  const { id } = await params;
  const { clientUserId } = await requirePortalScope();
  const supabase = await createClient();

  const { data: ticket } = await supabase
    .from("philgen_tickets")
    .select("id, subject, status, priority, created_at")
    .eq("id", id)
    .eq("user_id", clientUserId)
    .maybeSingle();

  if (!ticket) notFound();

  const { data: messages } = await supabase
    .from("philgen_ticket_messages")
    .select("id, content, sender_id, created_at")
    .eq("ticket_id", id)
    .order("created_at", { ascending: true });

  return (
    <div>
      <Link href="/portal/tickets" className="text-sm font-semibold text-orange">
        ← All tickets
      </Link>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-navy">{ticket.subject}</h1>
        <Badge>{ticket.status}</Badge>
      </div>
      <p className="mt-1 text-xs text-muted">
        Opened {new Date(ticket.created_at).toLocaleString()}
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-5">
        <div className="max-h-96 space-y-3 overflow-y-auto">
          {messages && messages.length > 0 ? (
            messages.map((m) => (
              <div
                key={m.id}
                className={`rounded-lg px-4 py-3 text-sm ${
                  m.sender_id === clientUserId ? "ml-8 bg-navy text-white" : "mr-8 bg-sand"
                }`}
              >
                {m.content}
                <p className="mt-1 text-[10px] opacity-70">
                  {new Date(m.created_at).toLocaleString()}
                </p>
              </div>
            ))
          ) : (
            <EmptyState
              title="No messages yet"
              description="Send the first reply below."
            />
          )}
        </div>
        {ticket.status !== "closed" ? (
          <TicketMessageComposer ticketId={id} />
        ) : (
          <p className="mt-4 text-sm text-muted">This ticket is closed.</p>
        )}
      </div>
    </div>
  );
}