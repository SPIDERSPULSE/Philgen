/** Escape HTML so untrusted strings are safe for dangerouslySetInnerHTML. */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Bold and links, applied to text that has already been escaped. */
function formatInline(escaped: string): string {
  return escaped
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]*)\)/g, '<a href="$2">$1</a>');
}

/**
 * Blog body → safe HTML. Input is escaped first, then a small Markdown subset
 * (headings, lists, bold, links) is formatted. A leading `# Title` is dropped
 * because the page renders the post title as its own h1.
 */
export function plainTextToSafeHtml(input: string): string {
  const lines = escapeHtml(input ?? "").trim().split(/\r\n|\r|\n/);
  if (/^#\s+/.test(lines[0])) lines.shift();

  const html: string[] = [];
  let paragraph: string[] = [];
  let list: { tag: "ul" | "ol"; items: string[] } | null = null;

  const flush = () => {
    if (paragraph.length) html.push(`<p>${paragraph.join("<br />")}</p>`);
    if (list) {
      const items = list.items.map((item) => `<li>${item}</li>`).join("");
      html.push(`<${list.tag}>${items}</${list.tag}>`);
    }
    paragraph = [];
    list = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    const heading = /^(#{1,6})\s+(.+)$/.exec(line);
    const item = /^(?:([-*])|\d+\.)\s+(.+)$/.exec(line);

    if (!line) {
      flush();
    } else if (heading) {
      flush();
      const tag = heading[1].length <= 2 ? "h2" : "h3";
      html.push(`<${tag}>${formatInline(heading[2])}</${tag}>`);
    } else if (item) {
      const tag = item[1] ? "ul" : "ol";
      if (paragraph.length || (list && list.tag !== tag)) flush();
      list ??= { tag, items: [] };
      list.items.push(formatInline(item[2]));
    } else {
      if (list) flush();
      paragraph.push(formatInline(line));
    }
  }
  flush();

  return html.join("\n");
}
