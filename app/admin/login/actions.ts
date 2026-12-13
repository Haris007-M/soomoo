"use server";

import { redirect } from "next/navigation";
import { sessionClient } from "../../lib/supabase/server";

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const supabase = await sessionClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) redirect("/admin/login?error=Wrong+email+or+password.");
  // Only the superadmin may use the dashboard. Anyone else is signed straight back out.
  if (data.user.app_metadata?.role !== "superadmin") {
    await supabase.auth.signOut();
    redirect("/admin/login?error=This+account+is+not+an+admin.");
  }
  redirect("/admin");
}

export async function signOut() {
  const supabase = await sessionClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
