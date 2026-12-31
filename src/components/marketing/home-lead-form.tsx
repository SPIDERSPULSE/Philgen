"use client";

import { FormEvent, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { TurnstileWidget } from "@/components/forms/turnstile-widget";
import { siteConfig } from "@/lib/site";
import { trackLead } from "@/lib/track";

const turnstileEnabled = Boolean(
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim(),
);

/** Compact homepage close-form (Ferrovant-style). */
export function HomeLeadForm() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const onTurnstileToken = useCallback((token: string | null) => {
    setTurnstileToken(token);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    if (turnstileEnabled && !turnstileToken) {
      setStatus("err");
      setMessage("Please complete the security check.");
      return;
    }
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone") || "",
          message: form.get("message"),
          service_interested: "Other / not sure",
          budget_range: "Not sure yet",
          source: "homepage-close",
          cf_turnstile_response: turnstileToken ?? undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Failed");
      formEl.reset();
      setTurnstileToken(null);
      trackLead("home");
      router.push("/thank-you?from=home");
    } catch (err) {
      setStatus("err");
      setMessage(
        err instanceof Error && err.message
          ? err.message
          : `Could not send. Call ${siteConfig.phoneDisplay}.`,
      );
    }
  }

  return (
    <form className="pg-lead-form" onSubmit={onSubmit}>
      <h3>Tell us about your project</h3>
      <p className="pg-lead-form__promise">{siteConfig.responseTime} No obligation.</p>
      <label>
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        Project notes
        <textarea name="message" rows={3} required placeholder="Location, scope, timeline…" />
      </label>
      {turnstileEnabled ? <TurnstileWidget onToken={onTurnstileToken} /> : null}
      <button type="submit" className="btn" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Get my free quote"}
      </button>
      {message ? (
        <p className={`pg-lead-form__msg${status === "err" ? " is-err" : ""}`} role="status">
          {message}
        </p>
      ) : null}
    </form>
  );
}
