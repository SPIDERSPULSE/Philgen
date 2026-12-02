"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function TestimonialSubmitForm() {
  const [clientName, setClientName] = useState("");
  const [quote, setQuote] = useState("");
  const [rating, setRating] = useState("5");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "fallback">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          client_name: clientName.trim(),
          quote: quote.trim(),
          rating: Number(rating),
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus("done");
        setMessage(
          "Thank you — your review is pending approval before it appears on the site.",
        );
        setClientName("");
        setQuote("");
      } else if (data.fallback) {
        setStatus("fallback");
        setMessage(data.fallback);
      } else {
        throw new Error(data.error ?? "Could not submit");
      }
    } catch {
      setStatus("fallback");
      setMessage(
        `We could not save your review online. Please email ${siteConfig.email} with your testimonial and we will verify it before publishing.`,
      );
    }
  }

  return (
    <div className="contact contact-form">
      <form onSubmit={onSubmit} className="container">
        <div className="section-header text-center">
          <p>Share your experience</p>
          <h2>Leave a review</h2>
        </div>
        <p className="text-center">
          Published reviews are moderated. We only show testimonials we can verify.
        </p>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="control-group">
              <input
                className="form-control"
                required
                placeholder="Your name *"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
              />
            </div>
            <div className="control-group">
              <select
                className="form-control"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} star{n !== 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
            <div className="control-group">
              <textarea
                className="form-control"
                required
                placeholder="Your experience working with Philgen *"
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
              />
            </div>
            {message ? (
              <p style={{ color: status === "fallback" ? "#c0392b" : "#030f27" }}>
                {message}
              </p>
            ) : null}
            <button type="submit" className="btn" disabled={status === "loading"}>
              {status === "loading" ? "Sending…" : "Submit review"}
            </button>
            <p className="mt-3" style={{ fontSize: 14 }}>
              Prefer email?{" "}
              <Link href={`mailto:${siteConfig.email}`}>{siteConfig.email}</Link>
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}