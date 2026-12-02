import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { ChangeEmailForm } from "@/components/portal/change-email-form";

export default async function PortalChangeEmailPage() {
  const actor = await requirePortalScope();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Change email</h1>
      <p className="mt-2 text-muted">
        Update the address you use to sign in to the client portal.
      </p>
      <div className="mt-8 max-w-xl">
        {actor.impersonating ? (
          <p className="text-sm text-muted">Email change is disabled while viewing as client.</p>
        ) : (
          <ChangeEmailForm currentEmail={user?.email ?? ""} />
        )}
      </div>
    </div>
  );
}