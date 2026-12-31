"use client";

import { FormEvent, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { TurnstileWidget } from "@/components/forms/turnstile-widget";
import { siteConfig } from "@/lib/site";
import { trackLead } from "@/lib/track";

const turnstileEnabled = Boolean(
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim(),
);

export function ServiceInquiryForm({
  serviceSlug,
  serviceTitle,
}: {
  serviceSlug: string;
  serviceTitle: string;
}) {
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
          // Store human title so admin lead lists stay readable (slug still in source)
          service_interested: serviceTitle,
          budget_range: "Not sure yet",
          source: `service-inquiry:${serviceSlug}`,
          cf_turnstile_response: turnstileToken ?? undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Failed");
      formEl.reset();
      trackLead("service");
      setTurnstileToken(null);
      router.push(`/thank-you?from=service&service=${encodeURIComponent(serviceSlug)}`);
    } catch (err) {
      setStatus("err");
      setMessage(
        err instanceof Error && err.message
          ? err.message
          : `Could not send. Call ${siteConfig.phoneDisplay} or email ${siteConfig.email}.`,
      );
    }
  }

  return (
    <form className="philgen-service-inquiry" onSubmit={onSubmit}>
      <h3>Inquire about {serviceTitle}</h3>
      <p className="philgen-service-inquiry__promise">
        {siteConfig.responseTime} No obligation.
      </p>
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
        Project description
        <textarea name="message" rows={4} required placeholder="Location, scope, timeline…" />
      </label>
      {turnstileEnabled ? <TurnstileWidget onToken={onTurnstileToken} /> : null}
      {message ? (
        <p className={status === "ok" ? "philgen-service-inquiry__ok" : "philgen-service-inquiry__err"}>
          {message}
        </p>
      ) : null}
      <button type="submit" className="btn" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Get a free quote"}
      </button>
    </form>
  );
}
