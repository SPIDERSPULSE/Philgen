"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export type EstimatorRate = {
  project_type: string;
  base_rate_per_sqft: number;
  label: string;
};

function formatKes(n: number) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(n);
}

export function EstimatorCalculator({ rates }: { rates: EstimatorRate[] }) {
  const [projectType, setProjectType] = useState(rates[0]?.project_type ?? "residential");
  const [sqft, setSqft] = useState(1200);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const selected = rates.find((r) => r.project_type === projectType) ?? rates[0];
  const range = useMemo(() => {
    if (!selected || !sqft || sqft < 1) return null;
    const mid = selected.base_rate_per_sqft * sqft;
    const low = mid * 0.85;
    const high = mid * 1.2;
    return { low, mid, high };
  }, [selected, sqft]);

  async function unlockEstimate(e: React.FormEvent) {
    e.preventDefault();
    if (!range) return;
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/estimator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || "Estimator visitor",
          email: email.trim(),
          project_type: projectType,
          sqft,
          estimate_low: range.low,
          estimate_high: range.high,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not save estimate");
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <div className="contact contact-form">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="section-header text-left">
              <p>Ballpark only</p>
              <h2>Project estimator</h2>
            </div>
            <p>
              Indicative KES range from square footage and project type — not a
              formal quote. Enter your email to reveal the range and we will follow
              up if you want a detailed quotation.
            </p>
            <div className="control-group">
              <label style={{ display: "block", marginBottom: 6 }}>Project type</label>
              <select
                className="form-control"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
              >
                {rates.map((r) => (
                  <option key={r.project_type} value={r.project_type}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="control-group">
              <label style={{ display: "block", marginBottom: 6 }}>
                Approximate area (sq ft)
              </label>
              <input
                type="number"
                className="form-control"
                min={100}
                max={500000}
                value={sqft}
                onChange={(e) => setSqft(Number(e.target.value))}
              />
            </div>
          </div>
          <div className="col-lg-6">
            <div
              className="p-4"
              style={{ background: "#fff", borderTop: "3px solid #fdbe33" }}
            >
              {status === "done" && range ? (
                <>
                  <h3 style={{ color: "#030f27" }}>Your indicative range</h3>
                  <p className="mb-1">
                    <strong>{formatKes(range.low)}</strong> —{" "}
                    <strong>{formatKes(range.high)}</strong>
                  </p>
                  <p className="mb-3" style={{ fontSize: 14 }}>
                    Midpoint reference: {formatKes(range.mid)}. Subject to site visit
                    and scope.
                  </p>
                  <Link className="btn" href="/contact?intent=quote">
                    Request formal quote
                  </Link>
                  <p style={{ fontSize: 13, marginTop: 12, marginBottom: 0 }}>
                    Prefer chat?{" "}
                    <Link href="/contact?intent=chat">Ask a question</Link> or we
                    can book a <Link href="/contact?intent=site-visit">site visit</Link>.
                  </p>
                </>
              ) : (
                <form onSubmit={unlockEstimate}>
                  <h3 style={{ color: "#030f27" }}>Unlock your range</h3>
                  <p style={{ fontSize: 14 }}>
                    We use your email only to follow up on this estimate — see{" "}
                    <Link href="/privacy">privacy</Link>.
                  </p>
                  <div className="control-group">
                    <input
                      className="form-control"
                      placeholder="Your name"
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
                  <button className="btn" type="submit" disabled={status === "loading"}>
                    {status === "loading" ? "Saving…" : "Show estimate range"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}