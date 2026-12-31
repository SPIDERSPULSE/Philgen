"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Props = {
  onNavigate?: () => void;
  className?: string;
};

export function HeaderAuthLinks({ onNavigate, className = "pg-header__auth" }: Props) {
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
    return (
      <Link href={href} className={className} onClick={onNavigate} title="Open your dashboard">
        <i className="fas fa-chart-line" aria-hidden />
        {isAdmin ? "Admin" : "My progress"}
      </Link>
    );
  }

  return (
    <Link
      href="/login"
      className={className}
      onClick={onNavigate}
      title="Client portal sign in"
    >
      <i className="fas fa-user" aria-hidden />
      Client portal
    </Link>
  );
}
