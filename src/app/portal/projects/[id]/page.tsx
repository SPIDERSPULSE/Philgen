import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { ChangeOrderForm } from "@/components/portal/change-order-form";
import {
  MilestoneTimeline,
  type PortalMilestone,
} from "@/components/portal/milestone-timeline";

type Props = { params: Promise<{ id: string }> };

const healthClass: Record<string, string> = {
  green: "bg-emerald-100 text-emerald-900",
  yellow: "bg-amber-100 text-amber-900",
  red: "bg-red-100 text-red-900",
};

export default async function PortalProjectDetailPage({ params }: Props) {
  const { id } = await params;
  const { clientUserId } = await requirePortalScope();
  const supabase = await createClient();

  const { data: project, error } = await supabase
    .from("philgen_projects")
    .select(
      "id, title, status, health, progress_percentage, estimated_budget, actual_spend, start_date, end_date, updated_at, philgen_project_milestones(id, title, status, due_at, client_visible), philgen_project_documents(id, title, doc_type, storage_path, created_at)",
    )
    .eq("id", id)
    .eq("user_id", clientUserId)
    .maybeSingle();

  if (error) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-navy">Project</h1>
        <p className="mt-4 text-sm text-muted">Could not load project: {error.message}</p>
      </div>
    );
  }

  if (!project) notFound();

  const milestones = project.philgen_project_milestones ?? [];
  const done = milestones.filter((m: { status: string }) => m.status === "done").length;
  const milestonePct =
    milestones.length > 0 ? Math.round((done / milestones.length) * 100) : null;
  const progressPct =
    milestonePct ?? (project.progress_percentage != null ? project.progress_percentage : 0);

  const hasFinancial =
    project.estimated_budget != null ||
    (project.actual_spend != null && Number(project.actual_spend) > 0);

  const { data: changeOrders } = await supabase
    .from("philgen_change_orders")
    .select("id, title, status, created_at")
    .eq("project_id", id)
    .order("created_at", { ascending: false });

  const docs = project.philgen_project_documents ?? [];
  const health = project.health ?? "green";

  return (
    <div>
      <Link href="/portal/projects" className="text-sm font-semibold text-orange">
        ← Back to projects
      </Link>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-navy">{project.title}</h1>
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{project.status.replace("_", " ")}</Badge>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase ${healthClass[health] ?? healthClass.green}`}
          >
            Health: {health}
          </span>
        </div>
      </div>

      <section className="mt-8 rounded-2xl border border-line bg-white p-6">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-navy">Milestone progress</span>
          <span className="text-muted">{progressPct}%</span>
        </div>
        <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-sand">
          <div
            className="h-full rounded-full bg-navy transition-all"
            style={{ width: `${Math.min(100, Math.max(0, progressPct))}%` }}
          />
        </div>
        <div className="mt-6 border-t border-line pt-6">
          <MilestoneTimeline
            projectId={id}
            milestones={milestones as PortalMilestone[]}
            projectStartDate={project.start_date}
            projectEndDate={project.end_date}
          />
        </div>
      </section>

      {hasFinancial ? (
        <section className="mt-6 grid gap-4 md:grid-cols-3">
          {project.estimated_budget != null ? (
            <div className="rounded-xl border border-line bg-white p-5">
              <p className="text-xs uppercase tracking-wide text-muted">Estimated budget</p>
              <p className="mt-2 text-xl font-bold text-navy">
                KES {Number(project.estimated_budget).toLocaleString()}
              </p>
            </div>
          ) : null}
          {project.actual_spend != null ? (
            <div className="rounded-xl border border-line bg-white p-5">
              <p className="text-xs uppercase tracking-wide text-muted">Actual spend</p>
              <p className="mt-2 text-xl font-bold text-navy">
                KES {Number(project.actual_spend).toLocaleString()}
              </p>
            </div>
          ) : null}
          {project.progress_percentage != null ? (
            <div className="rounded-xl border border-line bg-white p-5">
              <p className="text-xs uppercase tracking-wide text-muted">Reported progress</p>
              <p className="mt-2 text-xl font-bold text-navy">{project.progress_percentage}%</p>
            </div>
          ) : null}
        </section>
      ) : null}

      <section className="mt-10">
        <h2 className="text-xl font-bold text-navy">Documents</h2>
        {docs.length > 0 ? (
          <ul className="mt-4 space-y-3">
            {docs.map(
              (doc: {
                id: string;
                title: string;
                doc_type: string;
                storage_path: string;
              }) => (
                <li
                  key={doc.id}
                  className="flex items-center justify-between rounded-xl border border-line bg-white px-5 py-4"
                >
                  <div>
                    <p className="font-semibold">{doc.title}</p>
                    <p className="text-xs uppercase tracking-wide text-muted">{doc.doc_type}</p>
                  </div>
                  <span className="text-xs text-muted">{doc.storage_path}</span>
                </li>
              ),
            )}
          </ul>
        ) : (
          <div className="mt-4">
            <EmptyState
              title="No documents yet"
              description="Contracts and site files will appear here when Philgen shares them."
              action={
                <Link href="/portal/documents" className="text-sm font-semibold text-orange">
                  All documents
                </Link>
              }
            />
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-navy">Change orders</h2>
        {changeOrders && changeOrders.length > 0 ? (
          <ul className="mt-4 space-y-2">
            {changeOrders.map((co) => (
              <li
                key={co.id}
                className="flex items-center justify-between rounded-lg border border-line bg-white px-4 py-3 text-sm"
              >
                <span>{co.title}</span>
                <span className="text-muted">{co.status}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-muted">No change orders on record.</p>
        )}
        <div className="mt-6">
          <ChangeOrderForm projectId={id} />
        </div>
      </section>
    </div>
  );
}