import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { ProfileForm } from "@/components/portal/profile-form";
import { ProfileCompletenessBar } from "@/components/portal/profile-completeness-bar";
import { EmptyState } from "@/components/ui/empty-state";

export default async function PortalProfilePage() {
  const actor = await requirePortalScope();
  const { clientUserId } = actor;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const displayEmail = actor.impersonating ? "—" : (user?.email ?? "");

  const { data: profile } = await supabase
    .from("philgen_profiles")
    .select("*")
    .eq("id", clientUserId)
    .maybeSingle();

  const isEmpty =
    !profile ||
    (!profile.first_name &&
      !profile.last_name &&
      !profile.phone &&
      !profile.company &&
      !profile.address);

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Profile</h1>
      <p className="mt-2 text-muted">Your client details for Philgen projects.</p>
      <div className="mt-6 max-w-xl">
        <ProfileCompletenessBar profile={profile} showLink={false} />
      </div>
      {isEmpty ? (
        <div className="mt-6 max-w-xl">
          <EmptyState
            title="Complete your profile"
            description="Add your details below so we can reach you about site visits and quotes."
            action={
              <Link
                href="/contact"
                className="inline-block text-sm font-semibold text-orange"
              >
                Or contact Philgen →
              </Link>
            }
          />
        </div>
      ) : null}
      <div className="mt-6 max-w-xl">
        <ProfileForm
          email={displayEmail}
          profile={
            profile ?? {
              first_name: "",
              last_name: "",
              company: "",
              phone: "",
              address: "",
            }
          }
        />
        <p className="mt-4 text-sm text-muted">
          Need a different sign-in email?{" "}
          <Link href="/portal/change-email" className="font-semibold text-orange">
            Change email
          </Link>
        </p>
      </div>
    </div>
  );
}
