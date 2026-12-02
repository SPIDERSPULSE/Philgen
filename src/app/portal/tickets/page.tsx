import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryErrorBanner } from "@/components/ui/empty-state";
import { TicketCreateForm } from "@/components/portal/ticket-create-form";
import { Badge } from "@/components/ui/badge";

export default async function PortalTicketsPage() {
  const { clientUserId } = await requirePortalScope();
  const supabase = await createClient();

  const { data: projects } = await supabase
    .from("philgen_projects")
    .select("id, title")
    .eq("user_id", clientUserId);

  const { data: tickets, error } = await supabase
    .from("philgen_tickets")
    .select("id, subject, status, priority, created_at, updated_at")
    .eq("user_id", clientUserId)
    .order("updated_at", { ascending: false });

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Support tickets</h1>
      <p className="mt-2 text-muted">Track requests and replies with the Philgen team.</p>

      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-8">
        <TicketCreateForm projects={projects ?? []} />
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-navy">Your tickets</h2>
        {tickets && tickets.length > 0 ? (
          <ul className="mt-4 space-y-3">
            {tickets.map((t) => (
              <li
                key={t.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white px-5 py-4"
              >
                <div>
                  <Link href={`/portal/tickets/${t.id}`} className="font-semibold text-navy">
                    {t.subject}
                  </Link>
                  <p className="text-xs text-muted">
                    Updated {new Date(t.updated_at).toLocaleDateString()}
                  </p>
                </div>
                <Badge>{t.status}</Badge>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4">
            <EmptyState
              title="No tickets yet"
              description="Create a ticket above if you need help with billing, site issues, or project questions."
            />
          </div>
        )}
      </section>
    </div>
  );
}