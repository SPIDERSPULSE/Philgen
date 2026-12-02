"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TurnstileWidget } from "@/components/forms/turnstile-widget";
import { budgetRanges, coreServices } from "@/lib/site";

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

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const onTurnstileToken = useCallback((token: string | null) => {
    setTurnstileToken(token);
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      service_interested: defaultService ?? "",
      budget_range: "",
      phone: "",
    },
  });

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
          cf_turnstile_response: turnstileToken ?? undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send");
      setStatus("success");
      reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "success") {
    return (
      <div className="p-4" style={{ background: "#fff" }}>
        <h3 style={{ color: "#030f27" }}>Message received</h3>
        <p>Thanks for reaching out. We typically respond within 1 business day.</p>
        <button className="btn" type="button" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="control-group">
        <input
          className="form-control"
          placeholder="Your Name"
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
          placeholder="Message"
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
          {status === "loading" ? "Sending..." : "Send Message"}
        </button>
      </div>
    </form>
  );
}
