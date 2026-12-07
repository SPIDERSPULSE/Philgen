"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Props = {
  onNavigate?: () => void;
  variant?: "default" | "parallelogram";
};

export function HeaderAuthLinks({ onNavigate, variant = "default" }: Props) {
  const pathname = usePathname();
  const [loggedIn, setLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(async ({ data }) => {
      const session = data.session;
      setLoggedIn(Boolean(session));
      if (session?.user) {
        const { data: profile } = await supabase
          .from("philgen_profiles")
          .select("role")
          .eq("id", session.user.id)
          .maybeSingle();
        setIsAdmin(
          profile?.role === "admin" || profile?.role === "superadmin",
        );
      } else {
        setIsAdmin(false);
      }
      setReady(true);
    });
  }, [pathname]);

  if (ready && loggedIn) {
    const href = isAdmin ? "/admin" : "/portal";
    const label = isAdmin ? "Admin" : "Dashboard";
    return (
      <Link
        href={href}
        className={`nav-item nav-link philgen-auth-link${
          pathname.startsWith("/portal") || pathname.startsWith("/admin") ? " active" : ""
        }${variant === "parallelogram" ? " philgen-para-btn philgen-para-btn--portal" : ""}`}
        onClick={onNavigate}
      >
        <i className="fas fa-th-large philgen-nav-icon" aria-hidden />
        <span>{label}</span>
      </Link>
    );
  }

  // Keep client portal entry quiet so "Get a Quote" stays the primary action
  if (variant === "parallelogram") {
    return (
      <Link
        href="/login"
        className={`philgen-para-btn philgen-para-btn--in${pathname === "/login" ? " is-active" : ""}`}
        onClick={onNavigate}
        title="Client portal sign in"
      >
        Client login
      </Link>
    );
  }

  return (
    <Link
      href="/login"
      className={`nav-item nav-link${pathname === "/login" ? " active" : ""}`}
      onClick={onNavigate}
    >
      <i className="fas fa-sign-in-alt philgen-nav-icon" aria-hidden />
      <span>Client login</span>
    </Link>
  );
}
