/**
 * Allow only same-origin relative paths for post-login / OAuth redirects.
 * Rejects protocol-relative URLs, backslashes, and absolute URLs.
 */
export function safeRelativePath(
  raw: string | null | undefined,
  fallback = "/portal",
): string {
  if (!raw) return fallback;
  let value = raw.trim();
  try {
    value = decodeURIComponent(value);
  } catch {
    return fallback;
  }
  value = value.trim();
  if (!value.startsWith("/")) return fallback;
  if (value.startsWith("//")) return fallback;
  if (value.includes("://")) return fallback;
  if (value.includes("\\")) return fallback;
  if (/[\r\n\0]/.test(value)) return fallback;
  // Block auth loops
  if (
    value.startsWith("/login") ||
    value.startsWith("/signup") ||
    value.startsWith("/auth/")
  ) {
    return fallback;
  }
  return value;
}
