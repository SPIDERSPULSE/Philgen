"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type TeamAdminRow = {
  slug: string;
  name: string;
  role: string;
  title: string;
  image_url: string;
  facebook: string;
  twitter: string;
  instagram: string;
  linkedin: string;
  youtube: string;
  whatsapp: string;
};

export function TeamMemberForm({ member }: { member: TeamAdminRow }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOk("");
    const form = new FormData(e.currentTarget);
    const payload = {
      slug: member.slug,
      name: String(form.get("name") || ""),
      role: String(form.get("role") || ""),
      title: String(form.get("title") || ""),
      image_url: String(form.get("image_url") || ""),
      facebook: String(form.get("facebook") || ""),
      twitter: String(form.get("twitter") || ""),
      instagram: String(form.get("instagram") || ""),
      linkedin: String(form.get("linkedin") || ""),
      youtube: String(form.get("youtube") || ""),
      whatsapp: String(form.get("whatsapp") || ""),
      is_published: true,
      updated_at: new Date().toISOString(),
    };
    const supabase = createClient();
    const { error: upsertError } = await supabase
      .from("philgen_team_members")
      .upsert(payload, { onConflict: "slug" });
    setLoading(false);
    if (upsertError) {
      setError(upsertError.message);
      return;
    }
    setOk("Saved.");
    router.refresh();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-3 rounded-2xl border border-line bg-white p-5 shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">{member.name}</h2>
          <p className="text-xs text-muted font-mono">/{member.slug}</p>
        </div>
        {member.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.image_url}
            alt=""
            className="h-16 w-16 rounded-full object-cover border border-line"
          />
        ) : null}
      </div>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      {ok ? <p className="text-sm text-green-700">{ok}</p> : null}
      <div>
        <Label htmlFor={`${member.slug}-name`}>Name</Label>
        <Input id={`${member.slug}-name`} name="name" defaultValue={member.name} required />
      </div>
      <div>
        <Label htmlFor={`${member.slug}-title`}>Professional title</Label>
        <Input
          id={`${member.slug}-title`}
          name="title"
          defaultValue={member.title}
          placeholder="Practicing Civil & Structural Engineer"
        />
      </div>
      <div>
        <Label htmlFor={`${member.slug}-role`}>Role line</Label>
        <Input id={`${member.slug}-role`} name="role" defaultValue={member.role} />
      </div>
      <div>
        <Label htmlFor={`${member.slug}-image`}>Photo URL</Label>
        <Input
          id={`${member.slug}-image`}
          name="image_url"
          defaultValue={member.image_url}
          placeholder="/img/team/phillip.jpg"
        />
        <p className="mt-1 text-xs text-muted">
          Use a public path like `/img/team/…` or a full CDN/media URL. Leave blank social fields to
          inherit company socials.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {(
          [
            ["facebook", "Facebook"],
            ["twitter", "X / Twitter"],
            ["instagram", "Instagram"],
            ["linkedin", "LinkedIn"],
            ["youtube", "YouTube"],
            ["whatsapp", "WhatsApp"],
          ] as const
        ).map(([key, label]) => (
          <div key={key}>
            <Label htmlFor={`${member.slug}-${key}`}>{label}</Label>
            <Input
              id={`${member.slug}-${key}`}
              name={key}
              defaultValue={member[key]}
              placeholder="Company default if empty"
            />
          </div>
        ))}
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? "Saving…" : "Save team member"}
      </Button>
    </form>
  );
}
