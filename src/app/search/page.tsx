import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Philgen blog articles and portfolio projects.",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();

  const supabase = await createClient();
  let blogPosts: { slug: string; title: string; excerpt: string; category: string }[] = [];
  let projects: { slug: string; title: string; scope: string }[] = [];

  if (query.length >= 2) {
    const pattern = `%${query.replace(/%/g, "")}%`;
    const [blogRes, projectRes] = await Promise.all([
      supabase
        .from("philgen_blog_posts")
        .select("slug, title, excerpt, category")
        .eq("status", "published")
        .ilike("title", pattern)
        .order("published_at", { ascending: false })
        .limit(20),
      supabase
        .from("philgen_projects")
        .select("slug, title, scope")
        .eq("is_portfolio", true)
        .eq("is_published", true)
        .ilike("title", pattern)
        .order("created_at", { ascending: false })
        .limit(20),
    ]);
    blogPosts = blogRes.data ?? [];
    projects = projectRes.data ?? [];
  }

  return (
    <>
      <PageHeader title="Search" crumb="Search" />
      <div className="service">
        <div className="container" style={{ maxWidth: 720 }}>
          <form action="/search" method="get" className="mb-8">
            <label className="mb-2 block font-semibold" htmlFor="q">
              Search blog and portfolio
            </label>
            <div>
              <input
                id="q"
                name="q"
                type="search"
                defaultValue={query}
                placeholder="e.g. supervision, Nairobi"
                className="w-full rounded border border-line px-3 py-2"
                minLength={2}
              />
              <button type="submit" className="btn mt-3">
                Search
              </button>
            </div>
          </form>

          {query.length > 0 && query.length < 2 ? (
            <p className="text-muted">Enter at least 2 characters.</p>
          ) : null}

          {query.length >= 2 ? (
            <>
              <section className="mb-10">
                <h2 className="text-xl font-bold">Blog</h2>
                {blogPosts.length > 0 ? (
                  <ul className="mt-4 space-y-3">
                    {blogPosts.map((post) => (
                      <li key={post.slug}>
                        <Link href={`/blog/${post.slug}`} className="font-semibold text-navy">
                          {post.title}
                        </Link>
                        <p className="text-sm text-muted">{post.excerpt || post.category}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-muted">No matching articles.</p>
                )}
              </section>

              <section>
                <h2 className="text-xl font-bold">Portfolio</h2>
                {projects.length > 0 ? (
                  <ul className="mt-4 space-y-3">
                    {projects.map((project) => (
                      <li key={project.slug}>
                        <Link
                          href={`/portfolio/${project.slug}`}
                          className="font-semibold text-navy"
                        >
                          {project.title}
                        </Link>
                        <p className="text-sm text-muted">{project.scope}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-muted">No matching projects.</p>
                )}
              </section>
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}