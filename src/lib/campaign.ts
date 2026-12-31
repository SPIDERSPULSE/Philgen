/** Which ad or campaign brought the visitor. The cookie is only written after consent. */
export const CAMPAIGN_COOKIE = "philgen_campaign";

const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

export function campaignFromQuery(search: string): string {
  const params = new URLSearchParams(search);
  const parts: string[] = KEYS.map((k) => params.get(k)?.trim() ?? "").filter(Boolean);
  if (parts.length === 0) {
    if (params.has("gclid")) parts.push("google", "ads");
    else if (params.has("fbclid")) parts.push("meta", "click");
  }
  return clean(parts.join(" / "));
}

function clean(value: string) {
  return value.replace(/[^\w\s/.\-+]/g, "").slice(0, 200);
}

/** A note for the lead, e.g. "Campaign: google / cpc / villas". Empty when unknown. */
export function campaignNote(request: Request): string {
  const raw = request.headers.get("cookie")?.match(new RegExp(`(?:^|; )${CAMPAIGN_COOKIE}=([^;]*)`))?.[1];
  if (!raw) return "";
  try {
    const value = clean(decodeURIComponent(raw));
    return value ? `Campaign: ${value}` : "";
  } catch {
    return "";
  }
}
