"use client";

import { createBrowserClient } from "@supabase/ssr";

// Browser client, used only by the admin for uploading photos straight to Supabase Storage.
// It carries the signed-in admin's session, and storage rules only let the admin write.
export function browserClient() {
  return createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
}
