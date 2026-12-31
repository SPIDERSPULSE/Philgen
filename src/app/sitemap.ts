import type { MetadataRoute } from "next";
import {
  fallbackLocations,
  fallbackSpecialties,
  fallbackToolkit,
  marketingStaticRoutes,
} from "@/lib/marketing-content";
import { PLACEHOLDER_PATTERN } from "@/lib/blog-status";
import { ogImagePath, seoPages } from "@/lib/seo-pages";
import { coreServices, siteConfig, teamMembers } from "@/lib/site";
import { createPublicClient } from "@/lib/supabase/public";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;

  const staticRoutes = marketingStaticRoutes.map((path) => ({
    url: `${base}${path}`,
  }));

  const serviceRoutes = coreServices.map((s) => ({
    url: `${base}/services/${s.slug}`,
  }));

  const locationRoutes = fallbackLocations.map((loc) => ({
    url: `${base}/locations/${loc.slug}`,
  }));

  const specialtyRoutes = fallbackSpecialties.map((s) => ({
    url: `${base}/specialties/${s.slug}`,
  }));

  const toolkitRoutes = fallbackToolkit.map((t) => ({
    url: `${base}/toolkit/${t.slug}`,
  }));

  const teamRoutes = teamMembers.map((m) => ({ url: `${base}/team/${m.slug}` }));

  let portfolioRoutes: MetadataRoute.Sitemap = [];
  let blogRoutes: MetadataRoute.Sitemap = [];

  try {
    const supabase = createPublicClient();
    const { data: projects } = await supabase
      .from("philgen_projects")
      .select("slug, updated_at")
      .eq("is_portfolio", true)
      .eq("is_published", true);
    portfolioRoutes =
      projects?.map((p) => ({
        url: `${base}/portfolio/${p.slug}`,
        lastModified: p.updated_at ? new Date(p.updated_at) : undefined,
      })) ?? [];

    const { data: posts } = await supabase
      .from("philgen_blog_posts")
      .select("slug, updated_at")
      .eq("status", "published")
      .not("content", "ilike", PLACEHOLDER_PATTERN);
    blogRoutes =
      posts?.map((p) => ({
        url: `${base}/blog/${p.slug}`,
        lastModified: p.updated_at ? new Date(p.updated_at) : undefined,
      })) ?? [];
  } catch {
    /* sitemap still returns static routes */
  }

  return [
    ...staticRoutes,
    ...teamRoutes,
    ...serviceRoutes,
    ...locationRoutes,
    ...specialtyRoutes,
    ...toolkitRoutes,
    ...portfolioRoutes,
    ...blogRoutes,
  ].map((entry) => {
    const path = entry.url.slice(base.length) || "/";
    return seoPages[path] ? { ...entry, images: [`${base}${ogImagePath(path)}`] } : entry;
  });
}