import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseServiceKey, supabaseUrl } from "./env";

// Full-access client (bypasses row-level security). Server code only: saving orders,
// redeeming coupons, admin writes after the caller has been checked with requireAdmin().
// "server-only" makes the build fail if a client component ever imports this file.
export function serviceClient() {
  return createClient(supabaseUrl(), supabaseServiceKey(), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
