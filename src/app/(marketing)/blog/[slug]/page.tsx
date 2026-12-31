import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/marketing/page-header";
import { resolveBlogCoverImage } from "@/lib/blog-images";
import { plainTextToSafeHtml } from "@/lib/sanitize-html";
import { JsonLd, businessId } from "@/components/seo/json-ld";
import { isPlaceholderPost } from "@/lib/blog-status";
import { pageMeta } from "@/lib/seo";
import { ogImagePath } from "@/lib/seo-pages";
import { siteConfig } from "@/lib/site";
import { createPublicClient } from "@/lib/supabase/public";

type Props = { params: Promise<{ slug: string }> };

/** Posts are built on first visit, then cached. */
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await createPublicClient()
    .from("philgen_blog_posts")
    .select("title, content, meta_title, meta_description, excerpt, published_at, updated_at")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (!data) return { title: "Article", robots: { index: false } };
  return pageMeta(`/blog/${slug}`, {
    // The layout adds the brand, so drop one that was typed into the title.
    title: (data.meta_title || data.title).replace(/\s*\|\s*Philgen\s*$/i, ""),
    description: data.meta_description || data.excerpt || undefined,
    type: "article",
    publishedTime: data.published_at ?? undefined,
    modifiedTime: data.updated_at ?? undefined,
    index: !isPlaceholderPost(data.content),
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const supabase = createPublicClient();
  const { data: post } = await supabase
    .from("philgen_blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (!post) notFound();

  const dateLabel = post.published_at
    ? new Date(post.published_at).toLocaleDateString("en-KE", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt || undefined,
          image: `${siteConfig.url}${ogImagePath("/blog")}`,
          datePublished: post.published_at ?? undefined,
          dateModified: post.updated_at ?? post.published_at ?? undefined,
          mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
          author: { "@id": businessId },
          publisher: { "@id": businessId },
        }}
      />
      <PageHeader title="Blog" crumb="Blog" as="p" />
      <article className="philgen-post print-friendly">
        <div className="container philgen-post__shell">
          <div className="philgen-post__hero">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resolveBlogCoverImage(post.cover_image, post.slug)}
              alt={post.title}
            />
          </div>

          <header className="philgen-post__header">
            <div className="philgen-post__meta">
              <span className="philgen-post__cat">{post.category || "Insights"}</span>
              {dateLabel ? <time dateTime={post.published_at}>{dateLabel}</time> : null}
            </div>
            <h1>{post.title}</h1>
            {post.excerpt ? <p className="philgen-post__dek">{post.excerpt}</p> : null}
          </header>

          <div
            className="philgen-post__content about-text"
            dangerouslySetInnerHTML={{ __html: plainTextToSafeHtml(post.content ?? "") }}
          />

          <footer className="philgen-post__footer">
            <Link className="btn philgen-post__back" href="/blog">
              <i className="fas fa-arrow-left" aria-hidden /> All articles
            </Link>
            <Link className="btn philgen-post__cta" href="/contact?intent=quote">
              Talk to an engineer <i className="fas fa-arrow-right" aria-hidden />
            </Link>
          </footer>
        </div>
      </article>
    </>
  );
}
