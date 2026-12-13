"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { CHANNEL_TOKEN } from "../../../lib/catalog";
import { requireAdmin } from "../../../lib/supabase/auth";
import { endOfDay, flashUrl, nowMs, startOfDay, str } from "../../_ui";

const BACK = "/admin/announcements";
// Only same-site paths and web links are allowed, never javascript: or data: links.
const safeUrl = (u: string) => (u.startsWith("/") && !u.startsWith("//")) || /^https?:\/\//i.test(u);

// Quick links. The WhatsApp channel is stored as a token and turned into the real link when the site renders,
// so changing the channel link in Settings updates every announcement at once.
const QUICK: Record<string, { url: string; label: string }> = {
  channel: { url: CHANNEL_TOKEN, label: "Join the channel" },
  shop: { url: "/shop", label: "Shop now" },
  bag: { url: "/bag", label: "Open bag" },
};

export async function createAnnouncement(formData: FormData) {
  const { supabase } = await requireAdmin();
  const message = str(formData, "message").slice(0, 200);
  const kind = str(formData, "kind") === "popup" ? "popup" : "bar";
  const quick = QUICK[str(formData, "link_to")];
  const url = quick ? quick.url : str(formData, "link_url");
  const label = str(formData, "link_label").slice(0, 40) || quick?.label || "";
  if (!message) redirect(flashUrl(BACK, "error", "Write the message."));
  if (url && url !== CHANNEL_TOKEN && !safeUrl(url)) redirect(flashUrl(BACK, "error", "The link must start with / (a page on the site) or https://."));

  // The channel link has to exist, or the button would lead nowhere.
  if (url === CHANNEL_TOKEN) {
    const { data } = await supabase.from("site_settings").select("value").eq("key", "socials").maybeSingle();
    if (!(data?.value as { whatsapp_channel?: string } | null)?.whatsapp_channel) {
      redirect(flashUrl(BACK, "error", "Add your WhatsApp channel link in Settings first, then publish this."));
    }
  }

  // If the message names a code ("Use code WELCOME10"), that code must be a live coupon, so customers never see a dead code.
  const named = message.match(/\bcode[:\s]+([A-Za-z0-9-]{4,30})/i)?.[1];
  if (named && named === named.toUpperCase()) {
    const { data: c } = await supabase.from("coupons").select("is_active,expires_at,max_uses,used_count").eq("code", named).maybeSingle();
    const dead = !c || !c.is_active || (c.expires_at && new Date(c.expires_at).getTime() < nowMs()) || (c.max_uses !== null && c.used_count >= c.max_uses);
    if (dead) redirect(flashUrl(BACK, "error", `The code ${named} is not a live coupon. Create or turn it on in Coupons first, or fix the spelling.`));
  }
  const { error } = await supabase.from("announcements").insert({
    kind,
    message,
    link_url: url || null,
    link_label: url ? label || "Learn more" : null,
    starts_at: startOfDay(str(formData, "starts")),
    ends_at: endOfDay(str(formData, "ends")),
  });
  updateTag("announcements");
  redirect(flashUrl(BACK, error ? "error" : "ok", error ? error.message : "Announcement added."));
}

export async function setAnnouncementActive(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("announcements").update({ is_active: str(formData, "to") === "1" }).eq("id", str(formData, "id"));
  updateTag("announcements");
  redirect(flashUrl(BACK, error ? "error" : "ok", error ? error.message : "Updated."));
}

export async function deleteAnnouncement(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("announcements").delete().eq("id", str(formData, "id"));
  updateTag("announcements");
  redirect(flashUrl(BACK, error ? "error" : "ok", error ? error.message : "Announcement deleted."));
}
