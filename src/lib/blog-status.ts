/**
 * Seeded drafts carry this line until someone writes the article. They must not
 * be published, listed or indexed: thin placeholder pages drag down the whole site.
 */
export const PLACEHOLDER_MARKER = "Draft scheduled for editorial review";

/** PostgREST pattern for `.not("content", "ilike", PLACEHOLDER_PATTERN)`. */
export const PLACEHOLDER_PATTERN = `%${PLACEHOLDER_MARKER}%`;

export function isPlaceholderPost(content: string | null | undefined) {
  return !content?.trim() || content.includes(PLACEHOLDER_MARKER);
}
