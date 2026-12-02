import { createClient } from "@/lib/supabase/server";
import { requirePortalScope } from "@/lib/portal-scope";
import { ReferralActions } from "@/components/portal/referral-actions";
import { QueryErrorBanner } from "@/components/ui/empty-state";

export default async function PortalReferralsPage() {
  const { clientUserId } = await requirePortalScope();
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("philgen_profiles")
    .select("referral_code")
    .eq("id", clientUserId)
    .maybeSingle();

  const { data: referralRow, error } = await supabase
    .from("philgen_referrals")
    .select("referral_code")
    .eq("user_id", clientUserId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const code = profile?.referral_code ?? referralRow?.referral_code ?? null;

  return (
    <div>
      <h1 className="text-3xl font-bold text-navy">Referrals</h1>
      <p className="mt-2 text-muted">Invite others and share your Philgen referral code.</p>

      {error ? <QueryErrorBanner message={error.message} /> : null}

      <div className="mt-8 max-w-lg">
        <ReferralActions existingCode={code} />
      </div>
    </div>
  );
}