import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";
import { profileName } from "@/lib/admin/format";
import { Badge } from "@/components/ui/badge";

export default async function AdminClientsPage() {
  const supabase = await createClient();
  const { data: profiles, error } = await supabase
    .from("philgen_profiles")
    .select("id, first_name, last_name, company, phone, role, created_at")
    .order("created_at", { ascending: false });

  return (
    <div>
      <AdminPageTitle
        title="Clients"
        description="Directory of portal profiles (clients and staff)."
      />
      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-8 admin-card-list">
        {profiles && profiles.length > 0 ? (
          profiles.map((p) => (
            <Link
              key={p.id}
              href={`/admin/clients/${p.id}`}
              className="admin-card-list__item block hover:border-navy/20"
            >
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-bold text-navy">{profileName(p)}</h2>
                <Badge>{p.role}</Badge>
              </div>
              <p className="mt-1 text-sm text-muted">
                {p.phone || "No phone"} · {p.company || "—"}
              </p>
            </Link>
          ))
        ) : !error ? (
          <EmptyState title="No profiles yet" />
        ) : null}
      </div>
    </div>
  );
}