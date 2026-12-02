export const turnstileSiteKey =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || undefined;

export function turnstileSecretKey(): string | undefined {
  const key = process.env.TURNSTILE_SECRET_KEY;
  return key?.trim() || undefined;
}

/** Server-side Cloudflare Turnstile verification. Skips when secret is unset. */
export async function verifyTurnstileToken(token: string | undefined): Promise<{
  ok: boolean;
  skipped: boolean;
  error?: string;
}> {
  const secret = turnstileSecretKey();
  if (!secret) {
    return { ok: true, skipped: true };
  }
  if (!token?.trim()) {
    return { ok: false, skipped: false, error: "Missing CAPTCHA token" };
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  });

  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    { method: "POST", body, headers: { "Content-Type": "application/x-www-form-urlencoded" } },
  );
  const data = (await res.json()) as { success?: boolean };
  if (!data.success) {
    return { ok: false, skipped: false, error: "CAPTCHA verification failed" };
  }
  return { ok: true, skipped: false };
}