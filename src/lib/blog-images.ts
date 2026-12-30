const LEGACY_FALLBACKS = new Set(["/img/blog-1.jpg", "/img/blog-2.jpg", "/img/blog-3.jpg"]);

const FALLBACKS = [
  "/img/pg/hero-commercial.jpg",
  "/img/pg/construction.jpg",
  "/img/pg/design.jpg",
  "/img/pg/hero-interior.jpg",
  "/img/pg/finishing.jpg",
  "/img/pg/project-management.jpg",
  "/img/pg/civil.jpg",
  "/img/pg/development.jpg",
  "/img/pg/steel.jpg",
  "/img/pg/landscaping.jpg",
] as const;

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
    !isMissingAssetPath(raw) &&
    !LEGACY_FALLBACKS.has(raw)
  ) {
    return raw;
  }
  return FALLBACKS[hashSlug(slug) % FALLBACKS.length]!;
}
