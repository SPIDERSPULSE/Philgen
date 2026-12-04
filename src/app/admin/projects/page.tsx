import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ProjectCreateForm } from "@/components/admin/project-create-form";
import { Badge } from "@/components/ui/badge";
import { profileName } from "@/lib/admin/format";

export default async function AdminProjectsPage() {
  const supabase = await createClient();
  const [{ data: projects }, { data: clients }] = await Promise.all([
    supabase
      .from("philgen_projects")
      .select("*")
      .order("updated_at", { ascending: false }),
    supabase
      .from("philgen_profiles")
      .select("id, first_name, last_name, company, role")
      .eq("role", "client")
      .order("created_at", { ascending: false }),
  ]);

  const clientOptions =
    clients?.map((c) => ({
      id: c.id,
      label: profileName(c),
    })) ?? [];

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Project management</h1>
      <p className="mt-2 text-muted">
        Create client projects and publish portfolio case studies.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <ProjectCreateForm clients={clientOptions} />
        <div className="space-y-3">
          {projects && projects.length > 0 ? (
            projects.map((project) => (
              <div
                key={project.id}
                className="rounded-xl border border-line bg-white p-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-bold">{project.title}</h2>
                  <Badge>{project.status}</Badge>
                  {project.is_portfolio && <Badge>Portfolio</Badge>}
                  {project.is_published && <Badge>Published</Badge>}
                </div>
                <p className="mt-1 text-xs text-muted">
                  {project.slug}
                  {project.user_id
                    ? ` · portal ${String(project.user_id).slice(0, 8)}`
                    : " · no portal client"}
                </p>
                <p className="mt-2 text-sm text-muted">{project.scope}</p>
                <Link
                  href={`/admin/projects/${project.id}/report`}
                  className="mt-2 inline-block text-sm font-semibold text-navy underline"
                >
                  Progress report
                </Link>
              </div>
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-line bg-white p-6 text-sm text-muted">
              No projects yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
