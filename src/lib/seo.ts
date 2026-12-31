import type { Metadata } from "next";
import { ogImagePath, seoPages } from "@/lib/seo-pages";
import { siteConfig } from "@/lib/site";

type Overrides = {
  title?: string;
  description?: string;
  /** Use a photo or cover instead of the page's branded share image. */
  image?: string;
  type?: "website" | "article";
  index?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
};

/** Title, description, canonical and share cards for a public page. */
export function pageMeta(path: string, overrides: Overrides = {}): Metadata {
  const page = seoPages[path];
  const title = overrides.title ?? page?.title ?? siteConfig.name;
  const description = overrides.description ?? page?.description ?? siteConfig.description;
  const images = [
    {
      url: overrides.image ?? ogImagePath(path),
      width: 1200,
      height: 630,
      alt: `${page?.headline ?? title} — ${siteConfig.legalName}`,
    },
  ];

  return {
    // Titles that already name Philgen don't need the "| Philgen" suffix.
    title: title.includes("Philgen") ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.legalName,
      locale: "en_KE",
      images,
      ...(overrides.type === "article"
        ? {
            type: "article",
            publishedTime: overrides.publishedTime,
            modifiedTime: overrides.modifiedTime,
          }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images: [images[0].url] },
    ...(overrides.index === false ? { robots: { index: false, follow: true } } : {}),
  };
}
