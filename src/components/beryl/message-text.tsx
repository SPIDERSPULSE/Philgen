import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/** Renders the small markdown subset Beryl uses, without injecting any HTML. */
function inline(text: string, internalOnly: boolean, onNavigate?: () => void): ReactNode[] {
  return text
    .split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g)
    .map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      const href = link?.[2] ?? (/^https?:\/\//.test(part) ? part : null);
      const label = link?.[1] ?? part;
      if (href && /^\/(?![/\\])/.test(href)) {
        return (
          <Link key={i} href={href} onClick={onNavigate}>
            {label}
          </Link>
        );
      }
      // Web links stay plain text, so a blocked or pasted link cannot be opened from the chat.
      if (href && /^(https?:\/\/|www\.)/i.test(href)) {
        return <Fragment key={i}>{label}</Fragment>;
      }
      if (href && !internalOnly && /^(tel:|mailto:)/.test(href)) {
        return (
          <a key={i} href={href}>
            {label}
          </a>
        );
      }
      if (link) return <Fragment key={i}>{label}</Fragment>;
      if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
      return <Fragment key={i}>{part}</Fragment>;
    });
}

/** `internalOnly` keeps links that came from public text from leading out of the admin panel. */
export function MessageText({
  text,
  internalOnly = false,
  onNavigate,
}: {
  text: string;
  internalOnly?: boolean;
  onNavigate?: () => void;
}) {
  const blocks: ReactNode[] = [];
  let items: string[] = [];
  const flush = () => {
    if (!items.length) return;
    blocks.push(
      <ul key={blocks.length}>
        {items.map((item, i) => (
          <li key={i}>{inline(item, internalOnly, onNavigate)}</li>
        ))}
      </ul>,
    );
    items = [];
  };
  for (const line of text.split("\n")) {
    const bullet = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (bullet) {
      items.push(bullet[1]);
      continue;
    }
    flush();
    if (line.trim()) blocks.push(<p key={blocks.length}>{inline(line, internalOnly, onNavigate)}</p>);
  }
  flush();
  return <>{blocks}</>;
}
