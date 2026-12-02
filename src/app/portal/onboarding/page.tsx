import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { OnboardingCompleteButton } from "@/components/portal/onboarding-complete-button";

export default async function PortalOnboardingPage() {
  const { clientUserId } = await requirePortalScope();
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("philgen_profiles")
    .select("first_name, last_name, phone, onboarding_complete, notification_prefs")
    .eq("id", clientUserId)
    .maybeSingle();

  const profileComplete =
    Boolean(profile?.first_name?.trim()) &&
    Boolean(profile?.last_name?.trim()) &&
    Boolean(profile?.phone?.trim());

  const items = [
    {
      id: "profile",
      label: "Complete your profile",
      done: profileComplete,
      href: "/portal/profile",
      hint: "Name and phone help us reach you on site.",
    },
    {
      id: "contract",
      label: "Review your contract",
      done: false,
      href: "/portal/documents",
      hint: "Placeholder — open Documents when your contract is uploaded.",
      optional: true,
    },
    {
      id: "settings",
      label: "Choose notification preferences",
      done: Boolean(profile?.notification_prefs),
      href: "/portal/settings",
      hint: "Email, in-app, and marketing options.",
    },
  ];

  const canComplete = profileComplete && !profile?.onboarding_complete;

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Onboarding</h1>
      <p className="mt-2 text-muted">
        A short checklist before your first project kicks off.
      </p>

      {profile?.onboarding_complete ? (
        <div className="mt-8 rounded-xl border border-line bg-white p-6 text-sm text-muted">
          You have completed onboarding.{" "}
          <Link href="/portal" className="font-semibold text-orange">
            Back to dashboard
          </Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-line bg-white p-5"
            >
              <div>
                <p className="font-semibold text-navy">
                  {item.done ? "✓ " : "○ "}
                  {item.label}
                </p>
                <p className="mt-1 text-sm text-muted">{item.hint}</p>
              </div>
              <Link href={item.href} className="text-sm font-semibold text-orange">
                {item.done ? "Review" : "Start"}
              </Link>
            </li>
          ))}
        </ul>
      )}

      {!profile?.onboarding_complete ? (
        <div className="mt-10">
          <OnboardingCompleteButton disabled={!canComplete} />
        </div>
      ) : null}
    </div>
  );
}