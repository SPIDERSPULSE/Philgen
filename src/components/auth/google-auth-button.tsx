"use client";

import { useState } from "react";
import { safeRelativePath } from "@/lib/safe-redirect";
import { createClient } from "@/lib/supabase/client";

export function GoogleAuthButton({ nextPath }: { nextPath?: string }) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function signInWithGoogle() {
    setError("");
    setLoading(true);
    try {
      const supabase = createClient();
      const safeNext = safeRelativePath(nextPath, "");
      const redirectTo = safeNext
        ? `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeNext)}`
        : `${window.location.origin}/auth/callback`;
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo },
      });
      if (oauthError) {
        setError("Google sign-in not configured yet");
        setLoading(false);
      }
    } catch {
      setError("Google sign-in not configured yet");
      setLoading(false);
    }
  }

  return (
    <div className="philgen-auth__google-wrap">
      <button
        type="button"
        className="philgen-auth__google"
        onClick={signInWithGoogle}
        disabled={loading}
      >
        <svg
          aria-hidden
          width="18"
          height="18"
          viewBox="0 0 48 48"
          className="philgen-auth__google-icon"
        >
          <path
            fill="#FFC107"
            d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.5 29.4 4.5 24 4.5 12.7 4.5 3.5 13.7 3.5 25S12.7 45.5 24 45.5 44.5 36.3 44.5 25c0-1.6-.2-3.1-.5-4.5z"
          />
          <path
            fill="#FF3D00"
            d="M6.3 14.7l6.6 4.8C14.6 15.1 18.9 12.5 24 12.5c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.5 29.4 4.5 24 4.5 16.3 4.5 9.6 8.8 6.3 14.7z"
          />
          <path
            fill="#4CAF50"
            d="M24 45.5c5.2 0 9.9-2 13.3-5.2l-6.1-5.2C29.1 36.9 26.7 38 24 38c-5.2 0-9.6-3.3-11.2-8l-6.5 5C9.5 41.1 16.2 45.5 24 45.5z"
          />
          <path
            fill="#1976D2"
            d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.2-3.5 5.7-6.5 7.1l.1.1 6.1 5.2C36.9 39.2 44.5 33.5 44.5 25c0-1.6-.2-3.1-.5-4.5z"
          />
        </svg>
        {loading ? "Connecting..." : "Continue with Google"}
      </button>
      {error ? <p className="error">{error}</p> : null}
    </div>
  );
}
