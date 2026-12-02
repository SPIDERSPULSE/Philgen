import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { RedirectCreateForm } from "@/components/admin/redirect-create-form";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";

export default async function AdminRedirectsPage() {
  const supabase = await createClient();
  const { data: redirects, error } = await supabase
    .from("philgen_redirects")
    .select("id, from_path, to_path, permanent, created_at")
    .order("created_at", { ascending: false });

  return (
    <div>
      <AdminPageTitle title="Redirects" description="Path rules for migrations and SEO." />
      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <RedirectCreateForm />
        <div className="admin-card-list">
          {redirects && redirects.length > 0 ? (
            redirects.map((r) => (
              <article key={r.id} className="admin-card-list__item font-mono text-sm">
                <p>
                  <span className="font-semibold">{r.from_path}</span>
                  {" → "}
                  {r.to_path}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {r.permanent ? "301" : "302"} · {new Date(r.created_at).toLocaleDateString()}
                </p>
              </article>
            ))
          ) : !error ? (
            <EmptyState title="No redirects" />
          ) : null}
        </div>
      </div>
    </div>
  );
}