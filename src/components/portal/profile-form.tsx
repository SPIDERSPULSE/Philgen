"use client";

import { usePortalReadOnly } from "@/components/portal/portal-shell";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ProfileForm({
  email,
  profile,
}: {
  email: string;
  profile: {
    first_name: string;
    last_name: string;
    company: string;
    phone: string;
    address?: string;
  };
}) {
  const readOnly = usePortalReadOnly();
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (readOnly) {
      setStatus("Read-only while viewing as client.");
      return;
    }

    setLoading(true);
    const form = new FormData(e.currentTarget);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    const { error } = await supabase.from("philgen_profiles").upsert({
      id: user.id,
      first_name: String(form.get("first_name")),
      last_name: String(form.get("last_name")),
      company: String(form.get("company")),
      phone: String(form.get("phone")),
      address: String(form.get("address") ?? ""),
    });
    setLoading(false);
    setStatus(error ? error.message : "Saved");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-line bg-white p-6">
      <div>
        <Label>Email</Label>
        <Input value={email} disabled />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="first_name">First name</Label>
          <Input
            id="first_name"
            name="first_name"
            defaultValue={profile.first_name}
          />
        </div>
        <div>
          <Label htmlFor="last_name">Last name</Label>
          <Input
            id="last_name"
            name="last_name"
            defaultValue={profile.last_name}
          />
        </div>
      </div>
      <div>
        <Label htmlFor="company">Company</Label>
        <Input id="company" name="company" defaultValue={profile.company} />
      </div>
      <div>
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" name="phone" defaultValue={profile.phone} />
      </div>
      <div>
        <Label htmlFor="address">Address</Label>
        <Input
          id="address"
          name="address"
          defaultValue={profile.address ?? ""}
          placeholder="Site or billing address"
        />
      </div>
      {status && <p className="text-sm text-muted">{status}</p>}
      <Button type="submit" disabled={loading || readOnly}>
        {loading ? "Saving..." : "Save profile"}
      </Button>
    </form>
  );
}
