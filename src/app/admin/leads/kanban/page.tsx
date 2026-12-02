import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { LeadStatusSelect } from "@/components/admin/lead-status-select";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const columns = ["new", "contacted", "quoted", "won", "lost"] as const;

export default async function AdminLeadsKanbanPage() {
  const supabase = await createClient();
  const { data: leads, error } = await supabase
    .from("philgen_leads")
    .select("id, name, email, status, score, source, estimated_value")
    .order("created_at", { ascending: false });

  const byStatus = Object.fromEntries(
    columns.map((c) => [c, [] as typeof leads]),
  ) as Record<(typeof columns)[number], NonNullable<typeof leads>>;

  for (const lead of leads ?? []) {
    const key = columns.includes(lead.status as (typeof columns)[number])
      ? (lead.status as (typeof columns)[number])
      : "new";
    byStatus[key].push(lead);
  }

  return (
    <div>
      <AdminPageTitle
        title="Leads kanban"
        description="Pipeline board by status."
        actions={
          <Link
            href="/admin/leads"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            List view
          </Link>
        }
      />

      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-8 admin-kanban">
        {columns.map((col) => (
          <section key={col} className="admin-kanban__col">
            <h2 className="text-sm font-bold uppercase tracking-wide text-navy">
              {col}
              <span className="ml-2 text-muted">({byStatus[col].length})</span>
            </h2>
            <div className="mt-3 space-y-2">
              {byStatus[col].length === 0 ? (
                <p className="text-xs text-muted">No cards</p>
              ) : (
                byStatus[col].map((lead) => (
                  <article
                    key={lead.id}
                    className="rounded-lg border border-line bg-sand/30 p-3 text-sm"
                  >
                    <p className="font-semibold">{lead.name}</p>
                    <p className="text-xs text-muted">{lead.email}</p>
                    <p className="mt-1 text-xs">
                      {lead.source ?? "organic"} · {lead.score ?? "warm"}
                    </p>
                    <div className="mt-2">
                      <LeadStatusSelect id={lead.id} status={lead.status} />
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        ))}
      </div>

      {!error && (!leads || leads.length === 0) ? (
        <p className="mt-6">
          <EmptyState title="No leads in pipeline" />
        </p>
      ) : null}
    </div>
  );
}