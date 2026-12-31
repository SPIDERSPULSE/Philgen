"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { AuthBackLink } from "@/components/auth/auth-back-link";
import { GoogleAuthButton } from "@/components/auth/google-auth-button";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const supabase = createClient();
    const { error: authError } = await supabase.auth.signUp({
      email: String(form.get("email")),
      password: String(form.get("password")),
      options: {
        data: {
          first_name: String(form.get("first_name")),
          last_name: String(form.get("last_name")),
          phone: String(form.get("phone") || ""),
        },
      },
    });
    setLoading(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    router.push("/portal");
    router.refresh();
  }

  return (
    <div className="philgen-auth">
      <aside className="philgen-auth__hero" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="philgen-auth__hero-logo" src="/brand/philgen-horizontal.webp" width={605} height={96} alt="" />
        <h2>Join the client portal</h2>
        <p>
          Secure access to timelines, billing, and support for your renovation
          or build.
        </p>
      </aside>
      <div className="philgen-auth__card">
        <AuthBackLink />
        <h1>Create account</h1>
        <p>Join the Philgen client portal.</p>

        <GoogleAuthButton />
        <div className="philgen-auth__divider" role="separator">
          <span>or</span>
        </div>

        <form onSubmit={onSubmit}>
          <label htmlFor="first_name">First name</label>
          <input id="first_name" name="first_name" required />
          <label htmlFor="last_name">Last name</label>
          <input id="last_name" name="last_name" required />
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required />
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" />
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            minLength={8}
            required
          />
          {error && <p className="error">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create account"}
          </button>
        </form>

        <p className="philgen-auth__trust">We&apos;ll never share your email.</p>
        <p className="philgen-auth__trust">Your data is secure.</p>
        <p className="muted-link">
          Already have an account? <Link href="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
