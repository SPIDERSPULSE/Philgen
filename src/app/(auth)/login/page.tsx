"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import { AuthBackLink } from "@/components/auth/auth-back-link";
import { GoogleAuthButton } from "@/components/auth/google-auth-button";
import { safeRelativePath } from "@/lib/safe-redirect";
import { createClient } from "@/lib/supabase/client";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeRelativePath(searchParams.get("next"), "/portal");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const supabase = createClient();
    const { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({
        email: String(form.get("email")),
        password: String(form.get("password")),
      });
    if (authError) {
      setLoading(false);
      setError(authError.message);
      return;
    }
    let dest = next;
    if (!searchParams.get("next") && authData.user) {
      const { data: profile } = await supabase
        .from("philgen_profiles")
        .select("role")
        .eq("id", authData.user.id)
        .maybeSingle();
      if (profile?.role === "admin" || profile?.role === "superadmin") {
        dest = "/admin";
      }
    }
    setLoading(false);
    router.push(safeRelativePath(dest, "/portal"));
    router.refresh();
  }

  return (
    <div className="philgen-auth__card">
      <AuthBackLink />
      <h1>Sign in</h1>
      <p>Access your Philgen client or admin portal.</p>

      <GoogleAuthButton nextPath={next} />
      <div className="philgen-auth__divider" role="separator">
        <span>or</span>
      </div>

      <form onSubmit={onSubmit}>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
        />
        <p className="philgen-auth__forgot">
          <Link href="/forgot-password">Forgot password?</Link>
        </p>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <p className="philgen-auth__trust">We&apos;ll never share your email.</p>
      <p className="philgen-auth__trust">Your data is secure.</p>
      <p className="muted-link">
        New client? <Link href="/signup">Create an account</Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="philgen-auth">
      <aside className="philgen-auth__hero" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="philgen-auth__hero-logo" src="/brand/philgen-horizontal.webp" width={605} height={96} alt="" />
        <h2>Your projects, one portal</h2>
        <p>
          Track milestones, documents, and messages with a clear view of every
          build.
        </p>
      </aside>
      <Suspense>
        <LoginForm />
      </Suspense>
    </div>
  );
}
