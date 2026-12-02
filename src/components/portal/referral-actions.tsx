"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { usePortalReadOnly } from "@/components/portal/portal-shell";

function randomCode() {
  const part = crypto.randomUUID().split("-")[0].toUpperCase();
  return `PHIL-${part}`;
}

export function ReferralActions({ existingCode }: { existingCode: string | null }) {
  const readOnly = usePortalReadOnly();
  const router = useRouter();
  const [code, setCode] = useState(existingCode);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function createCode() {
    if (readOnly) {
      setStatus("Read-only while viewing as client.");
      return;
    }
    setLoading(true);
    setStatus("");
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      return;
    }
    const referral_code = randomCode();
    const { error: refErr } = await supabase.from("philgen_referrals").insert({
      user_id: user.id,
      referral_code,
      status: "active",
    });
    if (refErr) {
      setLoading(false);
      setStatus(refErr.message);
      return;
    }
    const { error: profErr } = await supabase
      .from("philgen_profiles")
      .update({ referral_code })
      .eq("id", user.id);
    setLoading(false);
    if (profErr) {
      setStatus(profErr.message);
      return;
    }
    setCode(referral_code);
    router.refresh();
  }

  if (code) {
    return (
      <div className="rounded-2xl border border-line bg-white p-6">
        <p className="text-xs uppercase tracking-wide text-muted">Your referral code</p>
        <p className="mt-2 font-mono text-2xl font-bold text-navy">{code}</p>
        <p className="mt-2 text-sm text-muted">
          Share this with someone planning a build. Philgen will attribute the referral when they get in touch.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-dashed border-line bg-white p-8 text-center">
      <p className="text-sm text-muted">You do not have a referral code yet.</p>
      {status ? <p className="mt-2 text-sm text-muted">{status}</p> : null}
      <Button type="button" className="mt-4" onClick={createCode} disabled={loading || readOnly}>
        {loading ? "Creating..." : "Generate referral code"}
      </Button>
    </div>
  );
}