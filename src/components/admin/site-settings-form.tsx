"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type Settings = {
  id: string;
  company_name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  service_area: string;
  response_time: string;
};

export function SiteSettingsForm({ settings }: { settings: Settings }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const supabase = createClient();
    const { error: updateError } = await supabase
      .from("philgen_site_settings")
      .update({
        company_name: String(form.get("company_name")),
        tagline: String(form.get("tagline")),
        email: String(form.get("email")),
        phone: String(form.get("phone")),
        address: String(form.get("address")),
        service_area: String(form.get("service_area")),
        response_time: String(form.get("response_time")),
        updated_at: new Date().toISOString(),
      })
      .eq("id", settings.id);
    setLoading(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    router.refresh();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="max-w-2xl space-y-3 rounded-2xl border border-line bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-bold">Site settings</h2>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div>
        <Label htmlFor="company_name">Company name</Label>
        <Input id="company_name" name="company_name" defaultValue={settings.company_name} required />
      </div>
      <div>
        <Label htmlFor="tagline">Tagline</Label>
        <Input id="tagline" name="tagline" defaultValue={settings.tagline} />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" defaultValue={settings.email} />
      </div>
      <div>
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" name="phone" defaultValue={settings.phone} />
      </div>
      <div>
        <Label htmlFor="address">Address</Label>
        <Textarea id="address" name="address" rows={2} defaultValue={settings.address} />
      </div>
      <div>
        <Label htmlFor="service_area">Service area</Label>
        <Input id="service_area" name="service_area" defaultValue={settings.service_area} />
      </div>
      <div>
        <Label htmlFor="response_time">Response time</Label>
        <Input id="response_time" name="response_time" defaultValue={settings.response_time} />
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Saving…" : "Save settings"}
      </Button>
    </form>
  );
}