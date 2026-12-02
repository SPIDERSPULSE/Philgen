"use client";

import { useState } from "react";
import Link from "next/link";

export function ToolkitLeadGate({
  slug,
  title,
  fileUrl,
}: {
  slug: string;
  title: string;
  fileUrl: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "unlocked" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: "",
          service_interested: `toolkit:${slug}`,
          budget_range: "Not sure yet",
          message: `Toolkit download request: ${title}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not unlock");
      setStatus("unlocked");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  const hasFile = Boolean(fileUrl);

  return (
    <div
      className="p-4 mb-4"
      style={{ background: "#fff", borderTop: "3px solid #fdbe33" }}
    >
      {status === "unlocked" ? (
        <>
          <h3 style={{ color: "#030f27" }}>Thanks — you&apos;re in</h3>
          {hasFile ? (
            <p>
              <Link className="btn" href={fileUrl} target="_blank" rel="noopener">
                Download {title}
              </Link>
            </p>
          ) : (
            <p className="mb-0">
              This resource is being prepared. We&apos;ll email you when the file is
              ready — no spam.
            </p>
          )}
        </>
      ) : (
        <form onSubmit={onSubmit} className="contact-form">
          <h3 style={{ color: "#030f27" }}>Get this resource</h3>
          <p style={{ fontSize: 14 }}>
            Enter your details to access the checklist. See our{" "}
            <Link href="/privacy">privacy policy</Link>.
          </p>
          <div className="control-group">
            <input
              className="form-control"
              required
              placeholder="Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="control-group">
            <input
              className="form-control"
              type="email"
              required
              placeholder="Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          {error ? <p className="error">{error}</p> : null}
          <button type="submit" className="btn" disabled={status === "loading"}>
            {status === "loading" ? "Unlocking…" : "Unlock download"}
          </button>
        </form>
      )}
    </div>
  );
}