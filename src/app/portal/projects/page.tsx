import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";

const phases = ["planning", "in_progress", "supervision", "completed"] as const;

export default async function PortalProjectsPage() {
  const { clientUserId } = await requirePortalScope();
  const supabase = await createClient();

  const { data: projects } = await supabase
    .from("philgen_projects")
    .select("*, philgen_project_milestones(*)")
    .eq("user_id", clientUserId)
    .order("updated_at", { ascending: false });

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">My projects</h1>
      <p className="mt-2 text-muted">
        Status tracker across planning, progress, supervision, and completion.
      </p>

      {projects && projects.length > 0 ? (
        <div className="mt-8 space-y-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-line bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">{project.title}</h2>
                  <Link
                    href={`/portal/projects/${project.id}`}
                    className="text-sm font-semibold text-orange"
                  >
                    Open project →
                  </Link>
                </div>
                <Badge>{project.status.replace("_", " ")}</Badge>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-4">
                {phases.map((phase) => {
                  const activeIndex = phases.indexOf(
                    project.status as (typeof phases)[number],
                  );
                  const phaseIndex = phases.indexOf(phase);
                  const done = phaseIndex <= activeIndex;
                  return (
                    <div
                      key={phase}
                      className={`rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wide ${
                        done
                          ? "bg-navy text-white"
                          : "bg-sand text-muted"
                      }`}
                    >
                      {phase.replace("_", " ")}
                    </div>
                  );
                })}
              </div>
              {project.philgen_project_milestones?.length > 0 && (
                <ul className="mt-6 space-y-2 border-t border-line pt-4">
                  {project.philgen_project_milestones.map(
                    (m: {
                      id: string;
                      title: string;
                      status: string;
                      due_at: string | null;
                    }) => (
                      <li
                        key={m.id}
                        className="flex items-center justify-between text-sm"
                      >
                        <span>{m.title}</span>
                        <span className="text-muted">{m.status}</span>
                      </li>
                    ),
                  )}
                </ul>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <EmptyState
            title="No projects assigned yet"
            description="Request a new build or renovation and Philgen will set up your project workspace."
            action={
              <Link
                href="/portal/request-project"
                className="inline-block text-sm font-semibold text-orange"
              >
                Request a project →
              </Link>
            }
          />
        </div>
      )}
    </div>
  );
}
