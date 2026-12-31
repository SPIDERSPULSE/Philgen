import { CHAT_ENTITY } from "@/lib/beryl/transcripts";
import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";

export default async function AdminAuditPage() {
  const supabase = await createClient();
  const { data: rows, error } = await supabase
    .from("philgen_activity_log")
    .select("id, action, entity, entity_id, meta, created_at, user_id")
    // Website chats have their own page.
    .neq("entity", CHAT_ENTITY)
    .order("created_at", { ascending: false })
    .limit(200);

  return (
    <div>
      <AdminPageTitle title="Audit log" description="Staff activity trail." />
      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-8 admin-data-table-wrap">
        <table className="admin-data-table">
          <thead>
            <tr>
              <th>When</th>
              <th>Action</th>
              <th>Entity</th>
              <th>ID</th>
            </tr>
          </thead>
          <tbody>
            {rows && rows.length > 0 ? (
              rows.map((row) => (
                <tr key={row.id}>
                  <td className="text-xs">
                    {new Date(row.created_at).toLocaleString()}
                  </td>
                  <td>{row.action}</td>
                  <td>{row.entity || "—"}</td>
                  <td className="font-mono text-xs">{row.entity_id || "—"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="text-muted">
                  No activity recorded
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {!error && (!rows || rows.length === 0) ? (
        <div className="mt-6">
          <EmptyState title="Audit log empty" />
        </div>
      ) : null}
    </div>
  );
}