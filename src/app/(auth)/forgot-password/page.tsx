"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { AuthBackLink } from "@/components/auth/auth-back-link";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email")).trim();
    const supabase = createClient();
    const redirectTo = `${window.location.origin}/login`;
    const { error: authError } = await supabase.auth.resetPasswordForEmail(
      email,
      { redirectTo },
    );
    setLoading(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    setSent(true);
  }

  return (
    <div className="philgen-auth">
      <aside className="philgen-auth__hero" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="philgen-auth__hero-logo" src="/brand/philgen-horizontal.webp" width={605} height={96} alt="" />
        <h2>Reset your password</h2>
        <p>We will email you a secure link to choose a new password.</p>
      </aside>
      <form onSubmit={onSubmit} className="philgen-auth__card">
        <AuthBackLink />
        <h1>Forgot password</h1>
        <p>Enter the email on your Philgen account.</p>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />
        {error && <p className="error">{error}</p>}
        {sent ? (
          <p className="philgen-auth__success">
            Check your inbox for a reset link. It may take a minute to arrive.
          </p>
        ) : null}
        <button type="submit" disabled={loading || sent}>
          {loading ? "Sending…" : sent ? "Email sent" : "Send reset link"}
        </button>
        <p className="muted-link">
          <Link href="/login">Back to sign in</Link>
        </p>
      </form>
    </div>
  );
}