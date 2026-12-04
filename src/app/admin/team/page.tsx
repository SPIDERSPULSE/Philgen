import { createClient } from "@/lib/supabase/server";
import { AdminPageTitle } from "@/components/admin/admin-page-title";
import { TeamMemberForm, type TeamAdminRow } from "@/components/admin/team-member-form";
import { QueryErrorBanner } from "@/components/ui/empty-state";
import { siteConfig, teamMembers } from "@/lib/site";

export default async function AdminTeamPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("philgen_team_members")
    .select(
      "slug, name, role, title, image_url, facebook, twitter, instagram, linkedin, youtube, whatsapp",
    );

  const bySlug = new Map((data || []).map((r) => [r.slug, r]));

  const rows: TeamAdminRow[] = teamMembers.map((m) => {
    const row = bySlug.get(m.slug);
    return {
      slug: m.slug,
      name: row?.name || m.name,
      role: row?.role || m.role,
      title:
        row?.title ||
        (m.slug === "phillip-kihara"
          ? "Practicing Civil & Structural Engineer"
          : "Practicing Civil Engineer"),
      image_url: row?.image_url || m.image,
      facebook: row?.facebook || "",
      twitter: row?.twitter || "",
      instagram: row?.instagram || "",
      linkedin: row?.linkedin || "",
      youtube: row?.youtube || "",
      whatsapp: row?.whatsapp || "",
    };
  });

  return (
    <div>
      <AdminPageTitle
        title="Team profiles"
        description={`Update owner photos and personal social links. Empty social fields use company defaults (${siteConfig.domain}).`}
      />
      {error ? (
        <QueryErrorBanner
          message={`${error.message} — run supabase/migrations/20260304_philgen_team_members.sql if the table is missing.`}
        />
      ) : null}
      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        {rows.map((member) => (
          <TeamMemberForm key={member.slug} member={member} />
        ))}
      </div>
    </div>
  );
}
