import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";

export default async function AdminMediaPage() {
  const supabase = await createClient();
  const { data: media, error } = await supabase
    .from("philgen_media")
    .select("id, path, alt, bucket, created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div>
      <AdminPageTitle title="Media library" description="Uploaded portfolio assets." />
      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-8 admin-card-list">
        {media && media.length > 0 ? (
          media.map((m) => (
            <article key={m.id} className="admin-card-list__item">
              <p className="font-mono text-sm">{m.path}</p>
              <p className="text-sm text-muted">
                {m.bucket} · {m.alt || "No alt text"}
              </p>
              <p className="text-xs text-muted">
                {new Date(m.created_at).toLocaleString()}
              </p>
            </article>
          ))
        ) : !error ? (
          <EmptyState
            title="No media files"
            description="Uploads will appear after storage integration."
          />
        ) : null}
      </div>
    </div>
  );
}