import { createPublicClient } from "@/lib/supabase/public";
import { siteConfig, teamMembers, type TeamMember } from "@/lib/site";

export type TeamSocials = {
  facebook?: string | null;
  twitter?: string | null;
  instagram?: string | null;
  linkedin?: string | null;
  youtube?: string | null;
  whatsapp?: string | null;
};

export type TeamMemberView = TeamMember & {
  title?: string;
  social: {
    facebook: string;
    twitter: string;
    instagram: string;
    linkedin: string;
    youtube: string;
    whatsapp: string;
  };
};

type DbTeamRow = {
  slug: string;
  name: string | null;
  role: string | null;
  title: string | null;
  image_url: string | null;
  facebook: string | null;
  twitter: string | null;
  instagram: string | null;
  linkedin: string | null;
  youtube: string | null;
  whatsapp: string | null;
};

function companySocials() {
  return { ...siteConfig.social };
}

function pickSocial(value: string | null | undefined, fallback: string) {
  const v = (value || "").trim();
  return v || fallback;
}

export function mergeTeamMember(
  base: TeamMember,
  row?: DbTeamRow | null,
): TeamMemberView {
  const company = companySocials();
  return {
    ...base,
    name: row?.name?.trim() || base.name,
    role: row?.role?.trim() || base.role,
    title: row?.title?.trim() || undefined,
    image: row?.image_url?.trim() || base.image,
    social: {
      facebook: pickSocial(row?.facebook, company.facebook),
      twitter: pickSocial(row?.twitter, company.twitter),
      instagram: pickSocial(row?.instagram, company.instagram),
      linkedin: pickSocial(row?.linkedin, company.linkedin),
      youtube: pickSocial(row?.youtube, company.youtube),
      whatsapp: pickSocial(row?.whatsapp, company.whatsapp),
    },
  };
}

export async function getTeamMembersView(): Promise<TeamMemberView[]> {
  try {
    const supabase = createPublicClient();
    const { data } = await supabase
      .from("philgen_team_members")
      .select(
        "slug, name, role, title, image_url, facebook, twitter, instagram, linkedin, youtube, whatsapp",
      )
      .eq("is_published", true);

    const bySlug = new Map((data as DbTeamRow[] | null)?.map((r) => [r.slug, r]));
    return teamMembers.map((m) => mergeTeamMember(m, bySlug.get(m.slug)));
  } catch {
    return teamMembers.map((m) => mergeTeamMember(m));
  }
}

export async function getTeamMemberViewBySlug(
  slug: string,
): Promise<TeamMemberView | undefined> {
  const all = await getTeamMembersView();
  return all.find((m) => m.slug === slug);
}
