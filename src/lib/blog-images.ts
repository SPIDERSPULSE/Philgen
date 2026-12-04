const FALLBACKS = ["/img/blog-1.jpg", "/img/blog-2.jpg", "/img/blog-3.jpg"] as const;

function hashSlug(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i += 1) {
    h = (h * 31 + input.charCodeAt(i)) >>> 0;
  }
  return h;
}

function isMissingAssetPath(path: string) {
  // Historical seed paths that were never shipped in /public
  return (
    path.startsWith("/images/blogs/") ||
    path.includes("/images/blogs/") ||
    path === "/og.jpg"
  );
}

/** Resolve a usable blog cover — never return empty/broken paths. */
export function resolveBlogCoverImage(
  coverImage: string | null | undefined,
  slug = "post",
) {
  const raw = (coverImage || "").trim();
  if (
    (raw.startsWith("/") || raw.startsWith("http://") || raw.startsWith("https://")) &&
    !isMissingAssetPath(raw)
  ) {
    return raw;
  }
  return FALLBACKS[hashSlug(slug) % FALLBACKS.length]!;
}
