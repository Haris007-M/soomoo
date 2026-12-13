// Reads the Supabase settings from .env.local and fails with a clear message if one is missing.
// URL and anon key are public by design (row-level security protects the data).
// The service-role key must never reach the browser: only server-only files may read it.

// True once .env.local has the public URL and anon key. The storefront checks this so it keeps
// working (on the starter catalogue) before Supabase is connected.
export const hasSupabase = () => !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const hasServiceKey = () => hasSupabase() && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

export function supabaseUrl(): string {
  const v = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!v) throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL in .env.local");
  return v;
}

export function supabaseAnonKey(): string {
  const v = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!v) throw new Error("Missing NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local");
  return v;
}

export function supabaseServiceKey(): string {
  const v = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!v) throw new Error("Missing SUPABASE_SERVICE_ROLE_KEY in .env.local");
  return v;
}
