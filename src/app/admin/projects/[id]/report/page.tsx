import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { QueryErrorBanner } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { formatMoney } from "@/lib/admin/format";

export default async function AdminProjectReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: project, error } = await supabase
    .from("philgen_projects")
    .select(
      "id, title, slug, status, health, progress_percentage, estimated_budget, actual_spend, start_date, end_date, updated_at",
    )
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return (
      <div>
        <AdminPageTitle title="Progress report" />
        <QueryErrorBanner message={error.message} />
      </div>
    );
  }
  if (!project) notFound();

  const { data: milestones } = await supabase
    .from("philgen_project_milestones")
    .select("id, title, status, due_at")
    .eq("project_id", id)
    .order("due_at", { ascending: true });

  const generated = new Date().toLocaleString();

  return (
    <div>
      <AdminPageTitle
        title="Progress report"
        description={`${project.title} · generated ${generated}`}
        actions={
          <Link href="/admin/projects" className="text-sm font-semibold underline">
            ← Projects
          </Link>
        }
      />

      <article className="report-print mt-8 space-y-6 rounded-2xl border border-line bg-white p-6 shadow-sm">
        <header>
          <h2 className="text-2xl font-bold text-navy">{project.title}</h2>
          <p className="text-sm text-muted">/{project.slug}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge>{project.status}</Badge>
            <Badge>{project.health}</Badge>
            <span className="text-sm text-muted">
              {project.progress_percentage ?? 0}% complete
            </span>
          </div>
        </header>

        <section>
          <h3 className="text-lg font-bold">Schedule</h3>
          <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold">Start</dt>
              <dd className="text-muted">{project.start_date ?? "—"}</dd>
            </div>
            <div>
              <dt className="font-semibold">Target end</dt>
              <dd className="text-muted">{project.end_date ?? "—"}</dd>
            </div>
            <div>
              <dt className="font-semibold">Last updated</dt>
              <dd className="text-muted">
                {project.updated_at
                  ? new Date(project.updated_at).toLocaleDateString()
                  : "—"}
              </dd>
            </div>
          </dl>
        </section>

        {project.estimated_budget != null || project.actual_spend != null ? (
          <section>
            <h3 className="text-lg font-bold">Budget</h3>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                Estimated:{" "}
                <strong>
                  {formatMoney(
                    project.estimated_budget != null
                      ? Number(project.estimated_budget)
                      : null,
                  )}
                </strong>
              </li>
              <li>
                Actual spend:{" "}
                <strong>{formatMoney(Number(project.actual_spend ?? 0))}</strong>
              </li>
            </ul>
          </section>
        ) : null}

        <section>
          <h3 className="text-lg font-bold">Milestones</h3>
          {milestones && milestones.length > 0 ? (
            <ul className="mt-3 space-y-2">
              {milestones.map((m) => (
                <li
                  key={m.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line px-3 py-2 text-sm"
                >
                  <span className="font-semibold">{m.title}</span>
                  <span className="text-muted">
                    {m.status}
                    {m.due_at ? ` · due ${new Date(m.due_at).toLocaleDateString()}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-muted">No milestones recorded.</p>
          )}
        </section>
      </article>

      <p className="no-print mt-4 text-sm text-muted">
        Share this URL with stakeholders or use your browser&apos;s print dialog.
      </p>
    </div>
  );
}