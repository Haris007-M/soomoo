import { createClient } from "@supabase/supabase-js";
import { supabaseAnonKey, supabaseUrl } from "./env";

// Storefront reads (products, announcements, banners, site settings).
// No cookies and no session, so pages that use it can still be cached and prerendered.
// Row-level security only lets this client see published rows.
export function publicClient() {
  return createClient(supabaseUrl(), supabaseAnonKey(), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
