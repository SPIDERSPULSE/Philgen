import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { EmptyState } from "@/components/ui/empty-state";

export default async function PortalDocumentsPage() {
  const { clientUserId } = await requirePortalScope();
  const supabase = await createClient();

  const { data: projects } = await supabase
    .from("philgen_projects")
    .select("id")
    .eq("user_id", clientUserId);

  const ids = projects?.map((p) => p.id) ?? [];
  const { data: docs } =
    ids.length > 0
      ? await supabase
          .from("philgen_project_documents")
          .select("*")
          .in("project_id", ids)
          .order("created_at", { ascending: false })
      : { data: [] };

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Documents</h1>
      <p className="mt-2 text-muted">
        Contracts, invoices, and site photos shared on your projects.
      </p>
      {docs && docs.length > 0 ? (
        <ul className="mt-8 space-y-3">
          {docs.map((doc) => (
            <li
              key={doc.id}
              className="flex items-center justify-between rounded-xl border border-line bg-white px-5 py-4"
            >
              <div>
                <p className="font-semibold">{doc.title}</p>
                <p className="text-xs uppercase tracking-wide text-muted">
                  {doc.doc_type}
                </p>
              </div>
              <span className="text-xs text-muted">{doc.storage_path}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8">
          <EmptyState
            title="No documents yet"
            description="Shared contracts, invoices, and site photos will show up here once a project is underway."
            action={
              <Link
                href="/contact"
                className="inline-block text-sm font-semibold text-orange"
              >
                Contact Philgen →
              </Link>
            }
          />
        </div>
      )}
    </div>
  );
}
