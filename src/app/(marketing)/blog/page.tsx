import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { BlogPagination } from "@/components/marketing/blog-pagination";
import { PageHeader } from "@/components/marketing/page-header";
import { resolveBlogCoverImage } from "@/lib/blog-images";
import { PLACEHOLDER_PATTERN } from "@/lib/blog-status";
import { createPublicClient } from "@/lib/supabase/public";

export const metadata = pageMeta("/blog");

const PAGE_SIZE = 9;

type Props = {
  searchParams: Promise<{ page?: string }>;
};

export default async function BlogPage({ searchParams }: Props) {
  const sp = await searchParams;
  const requested = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);

  const supabase = createPublicClient();
  const { count } = await supabase
    .from("philgen_blog_posts")
    .select("id", { count: "exact", head: true })
    .eq("status", "published")
    .not("content", "ilike", PLACEHOLDER_PATTERN);

  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(requested, totalPages);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const { data: posts } = await supabase
    .from("philgen_blog_posts")
    .select("slug, title, excerpt, category, published_at, cover_image")
    .eq("status", "published")
    .not("content", "ilike", PLACEHOLDER_PATTERN)
    .order("published_at", { ascending: false })
    .range(from, to);

  const hasPosts = posts && posts.length > 0;

  return (
    <>
      <PageHeader title="Blog" crumb="Blog" />
      <AboveFoldCta
        title="Field notes, not filler"
        body="Articles appear here when we have something useful to share."
        primaryHref="/toolkit"
        primaryLabel="Free toolkit"
      />
      <div className="service philgen-blog-index">
        <div className="container">
          <div className="section-header text-center">
            <p>Insights</p>
            <h2>Latest articles</h2>
          </div>
          {hasPosts ? (
            <>
              <div className="row">
                {posts.map((post) => (
                  <div className="col-md-6 col-lg-4 mb-4" key={post.slug}>
                    <article className="philgen-blog-preview">
                      <Link href={`/blog/${post.slug}`} className="philgen-blog-preview__media">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={resolveBlogCoverImage(post.cover_image, post.slug)}
                          alt=""
                        />
                        <span className="philgen-blog-preview__badge">
                          {post.category || "Insights"}
                        </span>
                      </Link>
                      <div className="philgen-blog-preview__body">
                        <time dateTime={post.published_at ?? undefined}>
                          {post.published_at
                            ? new Date(post.published_at).toLocaleDateString("en-KE", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })
                            : "Draft"}
                        </time>
                        <h3>
                          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </h3>
                        <p>{post.excerpt}</p>
                        <Link href={`/blog/${post.slug}`} className="philgen-blog-preview__more">
                          Read post <i className="fas fa-arrow-right" aria-hidden />
                        </Link>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
              <BlogPagination page={page} totalPages={totalPages} />
            </>
          ) : (
            <div className="philgen-empty-state">
              <h3>No blog posts yet</h3>
              <p>
                We&apos;re drafting practical guides for Kenyan builds. Check back soon or
                subscribe via <Link href="/contact">contact</Link>.
              </p>
              <Link className="btn" href="/resources">
                Browse resources
              </Link>
            </div>
          )}
        </div>
      </div>
      <div className="about" style={{ paddingBottom: 45 }}>
        <div className="container text-center">
          <Link className="btn" href="/contact">
            Suggest a topic
          </Link>
        </div>
      </div>
    </>
  );
}
