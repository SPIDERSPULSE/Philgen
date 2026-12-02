import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { SiteSettingsForm } from "@/components/admin/site-settings-form";
import { QueryErrorBanner } from "@/components/ui/empty-state";

export default async function AdminSettingsPage() {
  const supabase = await createClient();
  const { data: settings, error } = await supabase
    .from("philgen_site_settings")
    .select("*")
    .eq("id", "default")
    .maybeSingle();

  return (
    <div>
      <AdminPageTitle
        title="Settings"
        description="Company contact details shown on the public site."
      />
      {error ? <QueryErrorBanner message={error.message} /> : null}
      {settings ? (
        <div className="mt-8">
          <SiteSettingsForm settings={settings} />
        </div>
      ) : !error ? (
        <p className="mt-8 text-sm text-muted">No settings row found.</p>
      ) : null}
    </div>
  );
}