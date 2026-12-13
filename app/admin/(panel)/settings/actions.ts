"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "../../../lib/supabase/auth";
import { flashUrl, str } from "../../_ui";

const BACK = "/admin/settings";
const KEYS = ["instagram", "tiktok", "facebook", "youtube", "whatsapp_channel"] as const;

export async function saveSocials(formData: FormData) {
  const { supabase } = await requireAdmin();
  const value: Record<string, string> = {};
  for (const k of KEYS) {
    const v = str(formData, k);
    if (v && !/^https:\/\//i.test(v)) redirect(flashUrl(BACK, "error", `The ${k.replace("_", " ")} link must start with https://`));
    value[k] = v;
  }
  const { error } = await supabase.from("site_settings").upsert({ key: "socials", value });
  updateTag("settings");
  redirect(flashUrl(BACK, error ? "error" : "ok", error ? error.message : "Social links saved. They show in the footer."));
}

// The welcome message you paste into the WhatsApp Business app (Tools -> Greeting message).
export async function saveWelcome(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("site_settings").upsert({ key: "whatsapp", value: { greeting: str(formData, "greeting").slice(0, 1000), code: str(formData, "code").toUpperCase().slice(0, 30) } });
  redirect(flashUrl(BACK, error ? "error" : "ok", error ? error.message : "Welcome message saved."));
}
