"use client";

import { usePortalReadOnly } from "@/components/portal/portal-shell";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export type NotificationPrefs = {
  email: boolean;
  push: boolean;
  marketing: boolean;
};

export function NotificationSettingsForm({
  prefs,
}: {
  prefs: NotificationPrefs;
}) {
  const readOnly = usePortalReadOnly();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (readOnly) {
      setStatus("Read-only while viewing as client.");
      return;
    }

    setLoading(true);
    const form = new FormData(e.currentTarget);
    const next: NotificationPrefs = {
      email: form.get("email") === "on",
      push: form.get("push") === "on",
      marketing: form.get("marketing") === "on",
    };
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
      .update({ notification_prefs: next })
      .eq("id", user.id);
    setLoading(false);
    setStatus(error ? error.message : "Preferences saved.");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-line bg-white p-6">
      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" name="email" defaultChecked={prefs.email} />
        <span>
          <Label>Email notifications</Label>
          <p className="text-xs text-muted">Project updates and ticket replies</p>
        </span>
      </label>
      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" name="push" defaultChecked={prefs.push} />
        <span>
          <Label>In-app notifications</Label>
          <p className="text-xs text-muted">Shown in your notification center</p>
        </span>
      </label>
      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" name="marketing" defaultChecked={prefs.marketing} />
        <span>
          <Label>Marketing</Label>
          <p className="text-xs text-muted">Tips, offers, and Philgen news</p>
        </span>
      </label>
      {status ? <p className="text-sm text-muted">{status}</p> : null}
      <Button type="submit" disabled={loading || readOnly}>
        {loading ? "Saving..." : "Save preferences"}
      </Button>
    </form>
  );
}