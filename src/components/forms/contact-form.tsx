"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TurnstileWidget } from "@/components/forms/turnstile-widget";
import { budgetRanges, coreServices, siteConfig } from "@/lib/site";
import { trackLead } from "@/lib/track";

const turnstileEnabled = Boolean(
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim(),
);

const schema = z.object({
  name: z.string().min(2, "Name is required").max(200),
  email: z.string().email("Enter a valid email").max(320),
  phone: z.string().max(50).optional(),
  service_interested: z.string().min(1, "Select a service"),
  budget_range: z.string().min(1, "Select a budget range"),
  message: z.string().min(10, "Tell us a bit more about the project").max(10000),
});

type FormValues = z.infer<typeof schema>;

function resolveServiceOption(raw?: string) {
  if (!raw?.trim()) return "";
  const value = raw.trim();
  const bySlug = coreServices.find((s) => s.slug === value);
  if (bySlug) return bySlug.title;
  const byTitle = coreServices.find(
    (s) => s.title.toLowerCase() === value.toLowerCase(),
  );
  if (byTitle) return byTitle.title;
  if (value.toLowerCase() === "other" || value.toLowerCase() === "other / not sure") {
    return "Other / not sure";
  }
  return value;
}

const intentPlaceholders: Record<string, string> = {
  quote: "Location, scope, timeline, and any drawings you already have…",
  "site-visit": "Preferred visit window, site location, and what you want reviewed…",
  chat: "Ask anything — budget questions, timing, or how we work…",
};

export function ContactForm({
  defaultService,
  intent,
}: {
  defaultService?: string;
  intent?: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const onTurnstileToken = useCallback((token: string | null) => {
    setTurnstileToken(token);
  }, []);

  const resolvedService = useMemo(
    () => resolveServiceOption(defaultService),
    [defaultService],
  );

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      service_interested: resolvedService,
      budget_range: "",
      phone: "",
      message: "",
    },
  });

  useEffect(() => {
    if (resolvedService) setValue("service_interested", resolvedService);
  }, [resolvedService, setValue]);

  async function onSubmit(values: FormValues) {
    setStatus("loading");
    setError("");
    if (turnstileEnabled && !turnstileToken) {
      setStatus("error");
      setError("Please complete the security check.");
      return;
    }
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          source: intent ? `contact-${intent}` : "contact",
          cf_turnstile_response: turnstileToken ?? undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send");
      reset();
      trackLead("contact");
      router.push("/thank-you?from=contact");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  const messagePlaceholder =
    (intent && intentPlaceholders[intent]) ||
    "Location, scope, timeline, and any drawings you already have…";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="control-group">
        <input
          className="form-control"
          placeholder="Your Name"
          autoComplete="name"
          {...register("name")}
        />
        {errors.name && (
          <p className="help-block text-danger">{errors.name.message}</p>
        )}
      </div>
      <div className="control-group">
        <input
          className="form-control"
          type="email"
          placeholder="Your Email"
          autoComplete="email"
          {...register("email")}
        />
        {errors.email && (
          <p className="help-block text-danger">{errors.email.message}</p>
        )}
      </div>
      <div className="control-group">
        <input
          className="form-control"
          placeholder="Your Phone"
          autoComplete="tel"
          {...register("phone")}
        />
      </div>
      <div className="control-group">
        <select className="form-control" {...register("service_interested")}>
          <option value="">Service interested</option>
          {coreServices.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Other / not sure">Other / not sure</option>
        </select>
        {errors.service_interested && (
          <p className="help-block text-danger">
            {errors.service_interested.message}
          </p>
        )}
      </div>
      <div className="control-group">
        <select className="form-control" {...register("budget_range")}>
          <option value="">Budget range</option>
          {budgetRanges.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
        {errors.budget_range && (
          <p className="help-block text-danger">{errors.budget_range.message}</p>
        )}
      </div>
      <div className="control-group">
        <textarea
          className="form-control"
          placeholder={messagePlaceholder}
          {...register("message")}
        />
        {errors.message && (
          <p className="help-block text-danger">{errors.message.message}</p>
        )}
      </div>
      {turnstileEnabled ? (
        <div className="control-group">
          <TurnstileWidget onToken={onTurnstileToken} />
        </div>
      ) : null}
      {status === "error" && (
        <p className="help-block text-danger">{error}</p>
      )}
      <div>
        <button className="btn" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : "Get my free quote"}
        </button>
        <p className="philgen-form-reassure" style={{ marginTop: 10, fontSize: 13, opacity: 0.85 }}>
          {siteConfig.responseTime} No obligation.
        </p>
      </div>
    </form>
  );
}
