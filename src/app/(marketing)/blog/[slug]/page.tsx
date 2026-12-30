import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/marketing/page-header";
import { resolveBlogCoverImage } from "@/lib/blog-images";
import { plainTextToSafeHtml } from "@/lib/sanitize-html";
import { siteConfig } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("philgen_blog_posts")
    .select("title, meta_title, meta_description, excerpt, cover_image")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (!data) return { title: "Article" };
  const title = data.meta_title || data.title;
  const description = data.meta_description || data.excerpt || siteConfig.description;
  const image = resolveBlogCoverImage(data.cover_image, slug);
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();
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
