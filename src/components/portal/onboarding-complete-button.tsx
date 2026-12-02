"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { usePortalReadOnly } from "@/components/portal/portal-shell";

export function OnboardingCompleteButton({ disabled }: { disabled: boolean }) {
  const readOnly = usePortalReadOnly();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function markComplete() {
    if (readOnly) {
      setStatus("Read-only while viewing as client.");
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      return;
    }
    const { error } = await supabase
      .from("philgen_profiles")
      .update({ onboarding_complete: true })
      .eq("id", user.id);
    setLoading(false);
    if (error) {
      setStatus(error.message);
      return;
    }
    router.push("/portal");
    router.refresh();
  }

  return (
    <div>
      <Button type="button" onClick={markComplete} disabled={disabled || loading || readOnly}>
        {loading ? "Saving..." : "Mark onboarding complete"}
      </Button>
      {disabled ? (
        <p className="mt-2 text-xs text-muted">Finish the required steps above first.</p>
      ) : null}
      {status ? <p className="mt-2 text-sm text-muted">{status}</p> : null}
    </div>
  );
}