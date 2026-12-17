/** Escape HTML so untrusted strings are safe for dangerouslySetInnerHTML. */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Plain-text blog body → escaped HTML with line breaks. */
export function plainTextToSafeHtml(input: string): string {
  return escapeHtml(input ?? "").replace(/\r\n|\r|\n/g, "<br />");
}
