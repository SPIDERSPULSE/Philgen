import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { EmptyState } from "@/components/ui/empty-state";
import { QueryErrorBanner } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";

export default async function PortalSnagsPage() {
  const { clientUserId } = await requirePortalScope();
  const supabase = await createClient();

  const { data: projects } = await supabase
    .from("philgen_projects")
    .select("id, title")
    .eq("user_id", clientUserId);

  const ids = projects?.map((p) => p.id) ?? [];

  const { data: snags, error } =
    ids.length > 0
      ? await supabase
          .from("philgen_snag_items")
          .select("id, title, details, status, project_id, created_at")
          .in("project_id", ids)
          .order("created_at", { ascending: false })
      : { data: [] as const, error: null };

  const projectTitle = new Map(projects?.map((p) => [p.id, p.title]) ?? []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Snag list</h1>
      <p className="mt-2 text-muted">Outstanding items across your projects.</p>

      {error ? <QueryErrorBanner message={error.message} /> : null}

      {!projects?.length ? (
        <div className="mt-8">
          <EmptyState
            title="No projects assigned"
            description="Snag items appear once you have an active project."
          />
        </div>
      ) : snags && snags.length > 0 ? (
        <ul className="mt-8 space-y-3">
          {snags.map((s) => (
            <li
              key={s.id}
              className="rounded-xl border border-line bg-white px-5 py-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-navy">{s.title}</p>
                <Badge>{s.status.replace("_", " ")}</Badge>
              </div>
              {s.details ? <p className="mt-2 text-sm text-muted">{s.details}</p> : null}
              <p className="mt-2 text-xs text-muted">
                {projectTitle.get(s.project_id) ?? "Project"} ·{" "}
                {new Date(s.created_at).toLocaleDateString()}
              </p>
              <Link
                href={`/portal/projects/${s.project_id}`}
                className="mt-2 inline-block text-sm font-semibold text-orange"
              >
                View project
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8">
          <EmptyState
            title="No snags logged"
            description="Open snag items from site walks will show here. None are recorded for your projects yet."
          />
        </div>
      )}
    </div>
  );
}