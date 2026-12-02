import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { RequestProjectForm } from "@/components/portal/request-project-form";

export default async function PortalRequestProjectPage() {
  const actor = await requirePortalScope();
  const { clientUserId } = actor;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("philgen_profiles")
    .select("first_name, last_name, phone")
    .eq("id", clientUserId)
    .maybeSingle();

  const name =
    [profile?.first_name, profile?.last_name].filter(Boolean).join(" ").trim() ||
    (actor.impersonating ? "Client" : user?.email?.split("@")[0]) ||
    "";

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Request a project</h1>
      <p className="mt-2 text-muted">
        Tell us about your next build. Submissions go to the Philgen leads queue with source
        &quot;portal&quot;.
      </p>
      <div className="mt-8 max-w-2xl">
        <RequestProjectForm
          defaults={{
            name,
            email: actor.impersonating ? "" : (user?.email ?? ""),
            phone: profile?.phone ?? "",
          }}
        />
      </div>
    </div>
  );
}