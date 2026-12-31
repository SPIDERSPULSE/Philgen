/** Links visitors send, so Beryl never opens, follows or repeats them. */

const SCHEME = /(?:javascript|data|vbscript|file|blob)\s*:[^\s]*/i;
const URL = /\b(?:https?:\/\/|www\.)[^\s<>"'`]+/gi;
const MARKDOWN = /\[[^\]]*]\(\s*[^)\s]+\)/g;
const BARE =
  /\b(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:com|net|org|io|co|ke|app|dev|info|xyz|me|ly|ai|tv|cc|uk|us|biz|online|site|shop|link|click|page|pro|cloud)(?:\/[^\s<>"'`]*)?/gi;

function tidy(value: string) {
  return value.replace(/[),.;:!?]+$/g, "").trim();
}

/** Unique links found in a message, in the order they appear. */
export function findLinks(text: string): string[] {
  const found: string[] = [];
  const add = (raw: string) => {
    const value = tidy(raw);
    if (value && !found.includes(value)) found.push(value);
  };
  const scheme = text.match(SCHEME);
  if (scheme) add(scheme[0]);
  for (const match of text.match(MARKDOWN) ?? []) {
    add(match.match(/\(([^)\s]+)\)/)?.[1] ?? match);
  }
  for (const match of text.match(URL) ?? []) add(match);
  for (const match of text.match(BARE) ?? []) {
    const at = text.toLowerCase().indexOf(match.toLowerCase());
    if (at > 0 && text[at - 1] === "@") continue;
    add(match);
  }
  return found;
}

export function containsLink(text: string) {
  return findLinks(text).length > 0;
}

/** Shown instead of sending the message to the model. The links stay plain text. */
export function blockedLinkReply(text: string) {
  const links = findLinks(text);
  const listed = links.map((link) => `- ${link}`).join("\n");
  const one = links.length === 1;
  return [
    one ? "That link is blocked. I can't open or follow links in this chat." : "Those links are blocked. I can't open or follow links in this chat.",
    "",
    one ? "Blocked:" : "Blocked links:",
    listed,
    "",
    "Please type your question in words, or call the office. I can still help with Philgen services, prices and bookings.",
  ].join("\n");
}

/** Older turns stay in the chat history, so strip any links before the model sees them. */
export function withoutLinks(text: string) {
  if (!containsLink(text)) return text;
  return "[A link was removed from this message.]";
}
