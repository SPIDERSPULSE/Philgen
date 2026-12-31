import { createClient } from "@supabase/supabase-js";

/**
 * Anonymous client for public pages. It never reads cookies, so those pages can
 * be cached and served without running a function on every visit.
 */
export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
