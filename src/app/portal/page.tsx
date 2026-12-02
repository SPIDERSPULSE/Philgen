import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { ProfileCompletenessBar } from "@/components/portal/profile-completeness-bar";
import { EmptyState } from "@/components/ui/empty-state";

export default async function PortalDashboardPage() {
  const { clientUserId } = await requirePortalScope();
  const supabase = await createClient();

  const [{ data: projects }, { data: profile }] = await Promise.all([
    supabase
      .from("philgen_projects")
      .select("id, title, status, updated_at")
      .eq("user_id", clientUserId)
      .order("updated_at", { ascending: false }),
    supabase
      .from("philgen_profiles")
      .select(
        "onboarding_complete, first_name, last_name, phone, company, address",
      )
      .eq("id", clientUserId)
      .maybeSingle(),
  ]);

  const active = projects?.filter((p) => p.status !== "completed") ?? [];
  const completed = projects?.filter((p) => p.status === "completed") ?? [];
  const hasProjects = Boolean(projects && projects.length > 0);

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Dashboard</h1>
      <p className="mt-2 text-muted">
        Overview of your active Philgen projects and next steps.
      </p>

      <div className="mt-6 max-w-lg">
        <ProfileCompletenessBar profile={profile} />
      </div>

      {profile && !profile.onboarding_complete ? (
        <div className="mt-6 rounded-xl border border-orange/40 bg-white p-5">
          <p className="font-semibold text-navy">Finish onboarding</p>
          <p className="mt-1 text-sm text-muted">
            Complete your profile and preferences so we can kick off your project smoothly.
          </p>
          <Link
            href="/portal/onboarding"
            className="mt-3 inline-block text-sm font-semibold text-orange"
          >
            Go to onboarding checklist →
          </Link>
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-line bg-white p-5">
          <p className="text-xs uppercase tracking-wide text-muted">Active projects</p>
          <p className="mt-2 text-3xl font-bold text-navy">{active.length}</p>
        </div>
        <div className="rounded-xl border border-line bg-white p-5">
          <p className="text-xs uppercase tracking-wide text-muted">Completed</p>
          <p className="mt-2 text-3xl font-bold text-navy">{completed.length}</p>
        </div>
        <div className="rounded-xl border border-line bg-white p-5">
          <p className="text-xs uppercase tracking-wide text-muted">Total projects</p>
          <p className="mt-2 text-3xl font-bold text-navy">{projects?.length ?? 0}</p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-line bg-white p-5">
        <p className="text-xs uppercase tracking-wide text-muted">Quick links</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <Link href="/portal/messages" className="text-orange">
            Messages
          </Link>
          <Link href="/portal/tickets" className="text-orange">
            Tickets
          </Link>
          <Link href="/portal/billing" className="text-orange">
            Billing
          </Link>
          <Link href="/portal/documents" className="text-orange">
            Documents
          </Link>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-bold">Your projects</h2>
        {hasProjects ? (
          <ul className="mt-4 space-y-3">
            {projects!.map((project) => (
              <li
                key={project.id}
                className="flex items-center justify-between rounded-xl border border-line bg-white px-5 py-4"
              >
                <div>
                  <p className="font-semibold text-navy">{project.title}</p>
                  <p className="text-xs uppercase tracking-wide text-muted">
                    {project.status.replace("_", " ")}
                  </p>
                </div>
                <Link
                  href={`/portal/projects/${project.id}`}
                  className="text-sm font-semibold text-orange"
                >
                  View
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4">
            <EmptyState
              title="No projects yet"
              description="Once Philgen links a project to your account, it will appear here."
              action={
                <Link
                  href="/portal/request-project"
                  className="inline-block text-sm font-semibold text-orange"
                >
                  Request a new project →
                </Link>
              }
            />
          </div>
        )}
      </section>
    </div>
  );
}
