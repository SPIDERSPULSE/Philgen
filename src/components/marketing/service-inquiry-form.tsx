"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/lib/site";

export function ServiceInquiryForm({
  serviceSlug,
  serviceTitle,
}: {
  serviceSlug: string;
  serviceTitle: string;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone") || "",
          message: form.get("message"),
          service_interested: serviceSlug,
          budget_range: "Not sure yet",
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("ok");
      setMessage("Thanks — we respond within 24 hours.");
      e.currentTarget.reset();
    } catch {
      setStatus("err");
      setMessage(`Could not send. Call ${siteConfig.phoneDisplay} or email ${siteConfig.email}.`);
    }
  }

  return (
    <form className="philgen-service-inquiry" onSubmit={onSubmit}>
      <h3>Inquire about {serviceTitle}</h3>
      <p className="philgen-service-inquiry__promise">{siteConfig.responseTime}</p>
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
        <textarea name="message" rows={4} required />
      </label>
      {message ? (
        <p className={status === "ok" ? "philgen-service-inquiry__ok" : "philgen-service-inquiry__err"}>
          {message}
        </p>
      ) : null}
      <button type="submit" className="btn" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send inquiry"}
      </button>
    </form>
  );
}
