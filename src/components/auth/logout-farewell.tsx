"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const REDIRECT_MS = 2500;

export function LogoutFarewell() {
  const router = useRouter();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      router.push("/login");
      router.refresh();
    }, REDIRECT_MS);
    return () => window.clearTimeout(timer);
  }, [router]);

  return (
    <div className="philgen-logout-farewell" role="status" aria-live="polite">
      <div className="philgen-logout-farewell__inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="philgen-logout-farewell__mark" src="/brand/philgen-lockup.webp" width={640} height={381} alt="Philgen" />
        <h1 className="philgen-logout-farewell__message">
          You&apos;re signed out. See you soon.
        </h1>
      </div>
    </div>
  );
}
