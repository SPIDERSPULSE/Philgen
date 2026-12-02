import type { MetadataRoute } from "next";
import {
  fallbackLocations,
  fallbackSpecialties,
  fallbackToolkit,
  marketingStaticRoutes,
} from "@/lib/marketing-content";
import { coreServices, siteConfig } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const now = new Date();

  const staticRoutes = marketingStaticRoutes.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
  }));

  const serviceRoutes = coreServices.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
  }));

  const locationRoutes = fallbackLocations.map((loc) => ({
    url: `${base}/locations/${loc.slug}`,
    lastModified: now,
  }));

  const specialtyRoutes = fallbackSpecialties.map((s) => ({
    url: `${base}/specialties/${s.slug}`,
    lastModified: now,
  }));

  const toolkitRoutes = fallbackToolkit.map((t) => ({
    url: `${base}/toolkit/${t.slug}`,
    lastModified: now,
  }));

  let portfolioRoutes: MetadataRoute.Sitemap = [];
  let blogRoutes: MetadataRoute.Sitemap = [];

  try {
    const supabase = await createClient();
    const { data: projects } = await supabase
      .from("philgen_projects")
      .select("slug, updated_at")
      .eq("is_portfolio", true)
      .eq("is_published", true);
    portfolioRoutes =
      projects?.map((p) => ({
        url: `${base}/portfolio/${p.slug}`,
        lastModified: p.updated_at ? new Date(p.updated_at) : now,
      })) ?? [];

    const { data: posts } = await supabase
      .from("philgen_blog_posts")
      .select("slug, updated_at")
      .eq("status", "published");
    blogRoutes =
      posts?.map((p) => ({
        url: `${base}/blog/${p.slug}`,
        lastModified: p.updated_at ? new Date(p.updated_at) : now,
      })) ?? [];
  } catch {
    /* sitemap still returns static routes */
  }

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...locationRoutes,
    ...specialtyRoutes,
    ...toolkitRoutes,
    ...portfolioRoutes,
    ...blogRoutes,
  ];
}