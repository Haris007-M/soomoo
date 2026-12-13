"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "../../../lib/supabase/auth";
import { endOfDay, flashUrl, startOfDay, str } from "../../_ui";

const BACK = "/admin/banners";
const PLACEMENTS = ["home_banner", "shop_top", "bag_top"];
const safeUrl = (u: string) => (u.startsWith("/") && !u.startsWith("//")) || /^https?:\/\//i.test(u);

export async function createBanner(formData: FormData) {
  const { supabase } = await requireAdmin();
  const placement = str(formData, "placement");
  const image = str(formData, "image_url").split(/\r?\n/)[0]?.trim() ?? "";
  const link = str(formData, "link_url");
  if (!PLACEMENTS.includes(placement)) redirect(flashUrl(BACK, "error", "Pick where the banner goes."));
  if (!image) redirect(flashUrl(BACK, "error", "Upload an image first."));
  if (link && !safeUrl(link)) redirect(flashUrl(BACK, "error", "The link must start with / (a page on the site) or https://."));
  const { error } = await supabase.from("banners").insert({
    placement,
    title: str(formData, "title").slice(0, 80) || null,
    image_url: image,
    link_url: link || null,
    starts_at: startOfDay(str(formData, "starts")),
    ends_at: endOfDay(str(formData, "ends")),
  });
  updateTag("banners");
  redirect(flashUrl(BACK, error ? "error" : "ok", error ? error.message : "Banner added."));
}

export async function setBannerActive(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("banners").update({ is_active: str(formData, "to") === "1" }).eq("id", str(formData, "id"));
  updateTag("banners");
  redirect(flashUrl(BACK, error ? "error" : "ok", error ? error.message : "Updated."));
}

export async function deleteBanner(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("banners").delete().eq("id", str(formData, "id"));
  updateTag("banners");
  redirect(flashUrl(BACK, error ? "error" : "ok", error ? error.message : "Banner deleted."));
}
