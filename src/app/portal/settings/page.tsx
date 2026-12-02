import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import {
  NotificationSettingsForm,
  type NotificationPrefs,
} from "@/components/portal/notification-settings-form";
import { EmptyState } from "@/components/ui/empty-state";

const defaultPrefs: NotificationPrefs = {
  email: true,
  push: true,
  marketing: false,
};

export default async function PortalSettingsPage() {
  const { clientUserId } = await requirePortalScope();
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("philgen_profiles")
    .select("notification_prefs")
    .eq("id", clientUserId)
    .maybeSingle();

  const raw = profile?.notification_prefs as Partial<NotificationPrefs> | null;
  const hasSavedPrefs = raw != null && typeof raw === "object";
  const prefs: NotificationPrefs = {
    email: raw?.email ?? defaultPrefs.email,
    push: raw?.push ?? defaultPrefs.push,
    marketing: raw?.marketing ?? defaultPrefs.marketing,
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Settings</h1>
      <p className="mt-2 text-muted">Control how Philgen contacts you.</p>
      {!hasSavedPrefs ? (
        <div className="mt-6 max-w-lg">
          <EmptyState
            title="Using default notification settings"
            description="Save your preferences below, or reach out if you need help with account access."
            action={
              <Link
                href="/contact"
                className="inline-block text-sm font-semibold text-orange"
              >
                Contact support →
              </Link>
            }
          />
        </div>
      ) : null}
      <div className="mt-8 max-w-lg">
        <NotificationSettingsForm prefs={prefs} />
      </div>
      <p className="mt-6 text-sm text-muted">
        Profile details live on{" "}
        <Link href="/portal/profile" className="font-semibold text-orange">
          Profile
        </Link>
        . To change your sign-in email, use{" "}
        <Link href="/portal/change-email" className="font-semibold text-orange">
          Change email
        </Link>
        .
      </p>
    </div>
  );
}
