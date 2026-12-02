"use client";

import { usePortalReadOnly } from "@/components/portal/portal-shell";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ChangeEmailForm({ currentEmail }: { currentEmail: string }) {
  const readOnly = usePortalReadOnly();
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (readOnly) {
      setError("Read-only while viewing as client.");
      return;
    }

    setLoading(true);
    setError("");
    setStatus("");
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email")).trim();
    if (!email) {
      setLoading(false);
      setError("Enter a valid email address.");
      return;
    }
    const supabase = createClient();
    const { error: authError } = await supabase.auth.updateUser({ email });
    setLoading(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    setStatus(
      "We sent a confirmation link to your new address. Your sign-in email updates after you verify it.",
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-2xl border border-line bg-white p-6"
    >
      <p className="text-sm text-muted">
        Current email: <strong className="text-navy">{currentEmail}</strong>
      </p>
      <div>
        <Label htmlFor="email">New email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
        />
      </div>
      <p className="text-xs text-muted">
        Supabase will send a re-verification email. You may need to confirm from
        both addresses depending on your project settings.
      </p>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {status ? <p className="text-sm text-navy">{status}</p> : null}
      <Button type="submit" disabled={loading || readOnly}>
        {loading ? "Sending…" : "Update email"}
      </Button>
      <p className="text-sm">
        <Link href="/portal/profile" className="font-semibold text-orange">
          ← Back to profile
        </Link>
      </p>
    </form>
  );
}