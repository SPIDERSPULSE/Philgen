"use client";

import { useEffect, useState } from "react";
import { LogoutFarewell } from "@/components/auth/logout-farewell";
import { createClient } from "@/lib/supabase/client";

export default function LogoutPage() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function signOut() {
      try {
        const supabase = createClient();
        await supabase.auth.signOut();
      } catch {
        /* still show farewell */
      }
      if (!cancelled) setReady(true);
    }
    void signOut();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!ready) {
    return (
      <div className="philgen-logout-farewell philgen-logout-farewell--pending">
        <p className="philgen-logout-farewell__mark">Philgen</p>
      </div>
    );
  }

  return <LogoutFarewell />;
}
