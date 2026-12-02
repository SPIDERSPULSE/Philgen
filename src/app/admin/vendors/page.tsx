import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { VendorCreateForm } from "@/components/admin/vendor-create-form";
import { EmptyState, QueryErrorBanner } from "@/components/ui/empty-state";

export default async function AdminVendorsPage() {
  const supabase = await createClient();
  const { data: vendors, error } = await supabase
    .from("philgen_vendors")
    .select("id, name, trade, phone, email, notes")
    .order("name");

  return (
    <div>
      <AdminPageTitle title="Vendors" description="Subcontractors and suppliers." />
      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <VendorCreateForm />
        <div className="admin-card-list">
          {vendors && vendors.length > 0 ? (
            vendors.map((v) => (
              <article key={v.id} className="admin-card-list__item">
                <h2 className="font-bold">{v.name}</h2>
                <p className="text-sm text-muted">{v.trade || "General"}</p>
                <p className="mt-1 text-sm">
                  {v.phone} {v.email ? `· ${v.email}` : ""}
                </p>
                {v.notes ? <p className="mt-2 text-sm text-muted">{v.notes}</p> : null}
              </article>
            ))
          ) : !error ? (
            <EmptyState title="No vendors" />
          ) : null}
        </div>
      </div>
    </div>
  );
}