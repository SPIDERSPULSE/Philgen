import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/marketing/page-header";
import { createClient } from "@/lib/supabase/server";

function categoryFromSlug(slug: string) {
  return slug
    .split("-")
    .map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1) : ""))
    .join(" ");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const label = categoryFromSlug(slug);
  return {
    title: `${label} articles`,
    description: `Philgen blog posts in the ${label} category.`,
  };
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categoryLabel = categoryFromSlug(slug);
  const categoryLoose = slug.replace(/-/g, " ");

  const supabase = await createClient();
  const { data: published } = await supabase
    .from("philgen_blog_posts")
    .select("slug, title, excerpt, category, published_at")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  const needle = categoryLoose.toLowerCase();
  const posts =
    published?.filter(
      (post) =>
        post.category.toLowerCase() === categoryLabel.toLowerCase() ||
        post.category.toLowerCase().includes(needle),
    ) ?? [];

  if (!posts?.length) notFound();

  return (
    <>
      <PageHeader title={categoryLabel} crumb={`Blog / ${categoryLabel}`} />
      <div className="service">
        <div className="container">
          <p className="mb-6 text-center text-muted">
            <Link href="/blog">← All articles</Link>
          </p>
          <ul className="mx-auto max-w-2xl space-y-4">
            {posts.map((post) => (
              <li key={post.slug} className="rounded border border-line bg-white p-4">
                <h2 className="text-lg font-bold">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="mt-1 text-sm text-muted">{post.excerpt}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}