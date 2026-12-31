import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { ProfileCompletenessBar } from "@/components/portal/profile-completeness-bar";
import { EmptyState } from "@/components/ui/empty-state";

export default async function PortalDashboardPage() {
  const { clientUserId } = await requirePortalScope();
  const supabase = await createClient();

  const [{ data: projects }, { data: profile }, { data: unpaid }, { count: openTickets }] = await Promise.all([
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
    supabase
      .from("philgen_invoices")
      .select("id")
      .eq("client_id", clientUserId)
      .in("status", ["sent", "overdue"]),
    supabase
      .from("philgen_tickets")
      .select("id", { count: "exact", head: true })
      .eq("user_id", clientUserId)
      .in("status", ["open", "pending"]),
  ]);
  const owing = unpaid?.length ?? 0;

  const active = projects?.filter((p) => p.status !== "completed") ?? [];
  const hasProjects = Boolean(projects && projects.length > 0);

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">
        {profile?.first_name ? `Hello, ${profile.first_name}` : "Welcome"}
      </h1>
      <p className="mt-2 text-muted">
        {active.length
          ? `You have ${active.length} active ${active.length === 1 ? "project" : "projects"}.`
          : "Your projects, documents and invoices are all here."}
      </p>

      {owing ? (
        <Link href="/portal/billing" className="portal-due">
          <span>
            {owing} {owing === 1 ? "invoice is" : "invoices are"} waiting for payment
          </span>
          <strong>View and pay</strong>
        </Link>
      ) : null}

      <div className="portal-shortcuts">
        {[
          { href: "/portal/messages", icon: "fa-comments", label: "Message the team" },
          { href: "/portal/documents", icon: "fa-folder-open", label: "Documents" },
          { href: "/portal/billing", icon: "fa-file-invoice-dollar", label: "Invoices" },
          { href: "/portal/snags", icon: "fa-exclamation-circle", label: "Report a defect" },
          { href: "/portal/tickets", icon: "fa-life-ring", label: openTickets ? `Tickets (${openTickets} open)` : "Get support" },
          { href: "/portal/request-project", icon: "fa-plus", label: "Request a project" },
        ].map((s) => (
          <Link key={s.href} href={s.href}>
            <i className={`fas ${s.icon}`} aria-hidden />
            {s.label}
          </Link>
        ))}
      </div>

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
