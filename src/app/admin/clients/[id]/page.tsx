import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { ClientNoteForm } from "@/components/admin/client-note-form";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";
import { profileName } from "@/lib/admin/format";
import { Badge } from "@/components/ui/badge";

export default async function AdminClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: profile, error: profileError } = await supabase
    .from("philgen_profiles")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (profileError) {
    return (
      <div>
        <AdminPageTitle title="Client" />
        <QueryErrorBanner message={profileError.message} />
      </div>
    );
  }

  if (!profile) notFound();

  const [projectsRes, notesRes, ticketsRes] = await Promise.all([
    supabase
      .from("philgen_projects")
      .select("id, title, status, slug")
      .eq("user_id", id)
      .order("updated_at", { ascending: false }),
    supabase
      .from("philgen_client_notes")
      .select("id, body, created_at")
      .eq("client_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("philgen_tickets")
      .select("id, subject, status, priority, created_at")
      .eq("user_id", id)
      .order("created_at", { ascending: false }),
  ]);

  return (
    <div>
      <AdminPageTitle
        title={profileName(profile)}
        description={`Role: ${profile.role} · ID ${profile.id.slice(0, 8)}…`}
        actions={
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/admin/clients/${id}/impersonate`}
              className="rounded-md bg-navy px-3 py-2 text-sm font-semibold text-white"
            >
              View as client
            </Link>
            <Link href="/admin/clients" className="text-sm font-semibold text-navy underline">
              ← All clients
            </Link>
          </div>
        }
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-line bg-white p-5">
          <h2 className="text-lg font-bold">Profile</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div>
              <dt className="font-semibold">Phone</dt>
              <dd className="text-muted">{profile.phone || "—"}</dd>
            </div>
            <div>
              <dt className="font-semibold">Company</dt>
              <dd className="text-muted">{profile.company || "—"}</dd>
            </div>
            <div>
              <dt className="font-semibold">Address</dt>
              <dd className="text-muted">{profile.address || "—"}</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-xl border border-line bg-white p-5">
          <h2 className="text-lg font-bold">Notes</h2>
          {notesRes.error ? (
            <QueryErrorBanner message={notesRes.error.message} />
          ) : (
            <>
              <ClientNoteForm clientId={id} />
              <ul className="mt-4 space-y-3">
                {notesRes.data && notesRes.data.length > 0 ? (
                  notesRes.data.map((n) => (
                    <li key={n.id} className="rounded-lg bg-sand/40 p-3 text-sm">
                      <p>{n.body}</p>
                      <p className="mt-1 text-xs text-muted">
                        {new Date(n.created_at).toLocaleString()}
                      </p>
                    </li>
                  ))
                ) : (
                  <EmptyState title="No notes" description="Internal notes for this client." />
                )}
              </ul>
            </>
          )}
        </section>

        <section className="rounded-xl border border-line bg-white p-5 lg:col-span-2">
          <h2 className="text-lg font-bold">Projects</h2>
          {projectsRes.error ? (
            <QueryErrorBanner message={projectsRes.error.message} />
          ) : projectsRes.data && projectsRes.data.length > 0 ? (
            <div className="mt-3 admin-card-list">
              {projectsRes.data.map((p) => (
                <article key={p.id} className="admin-card-list__item">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{p.title}</span>
                    <Badge>{p.status}</Badge>
                  </div>
                  <p className="text-xs text-muted">{p.slug}</p>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState title="No linked projects" />
          )}
        </section>

        <section className="rounded-xl border border-line bg-white p-5 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold">Support tickets</h2>
            <Link href="/admin/tickets" className="text-sm font-semibold text-navy underline">
              All tickets
            </Link>
          </div>
          {ticketsRes.error ? (
            <QueryErrorBanner message={ticketsRes.error.message} />
          ) : ticketsRes.data && ticketsRes.data.length > 0 ? (
            <ul className="mt-3 admin-card-list">
              {ticketsRes.data.map((t) => (
                <li key={t.id}>
                  <Link
                    href={`/admin/tickets/${t.id}`}
                    className="admin-card-list__item block"
                  >
                    <span className="font-semibold">{t.subject}</span>
                    <span className="ml-2 text-sm text-muted">
                      {t.status} · {t.priority}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No tickets" />
          )}
        </section>
      </div>
    </div>
  );
}