import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { LeadsListPanel, type LeadRow } from "@/components/admin/leads-list-panel";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";
import { profileName } from "@/lib/admin/format";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function AdminLeadsPage() {
  const supabase = await createClient();
  const { data: leads, error } = await supabase
    .from("philgen_leads")
    .select("*")
    .order("created_at", { ascending: false });

  const assignProbe = await supabase
    .from("philgen_leads")
    .select("assigned_to")
    .limit(1);

  const assignEnabled =
    !assignProbe.error ||
    !(
      assignProbe.error.message.includes("assigned_to") ||
      assignProbe.error.message.includes("does not exist")
    );

  const { data: staffRows } = await supabase
    .from("philgen_profiles")
    .select("id, first_name, last_name, role")
    .in("role", ["admin", "superadmin"]);

  const staff =
    staffRows?.map((s) => ({
      id: s.id,
      label: profileName(s),
    })) ?? [];

  const rows = (leads ?? []) as LeadRow[];

  return (
    <div>
      <AdminPageTitle
        title="Leads"
        description="Every enquiry from the website and Beryl. Move each one from new to contacted, quoted, then won or lost."
        actions={
          <>
            <Link
              href="/admin/leads/kanban"
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              Kanban view
            </Link>
            <Link
              href="/admin/leads/export"
              className={cn(buttonVariants())}
            >
              Export CSV
            </Link>
          </>
        }
      />

      {error ? <QueryErrorBanner message={error.message} /> : null}

      {rows.length > 0 ? (
        <LeadsListPanel
          leads={rows}
          staff={staff}
          assignEnabled={assignEnabled}
        />
      ) : !error ? (
        <div className="mt-8">
          <EmptyState
            title="No leads yet"
            description="Contact form submissions will appear here."
          />
        </div>
      ) : null}
    </div>
  );
}