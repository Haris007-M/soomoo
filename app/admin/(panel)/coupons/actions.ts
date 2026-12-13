"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "../../../lib/supabase/auth";
import { endOfDay, flashUrl, int, startOfDay, str } from "../../_ui";

const BACK = "/admin/coupons";

export async function createCoupon(formData: FormData) {
  const { supabase } = await requireAdmin();
  const code = str(formData, "code").toUpperCase().replace(/[^A-Z0-9_-]/g, "");
  const kind = str(formData, "kind");
  const value = int(formData, "value");
  if (code.length < 3) redirect(flashUrl(BACK, "error", "The code needs at least 3 letters or numbers, for example WELCOME10."));
  if (kind !== "percent" && kind !== "fixed") redirect(flashUrl(BACK, "error", "Pick percent or fixed amount."));
  if (value <= 0 || (kind === "percent" && value > 100)) redirect(flashUrl(BACK, "error", kind === "percent" ? "A percent discount must be between 1 and 100." : "Enter the discount amount in rupees."));
  const maxUses = str(formData, "max_uses");
  const { error } = await supabase.from("coupons").insert({
    code,
    kind,
    value,
    min_order: int(formData, "min_order", 0),
    max_uses: maxUses ? Math.max(1, int(formData, "max_uses", 1)) : null,
    starts_at: startOfDay(str(formData, "starts")),
    expires_at: endOfDay(str(formData, "expires")),
    note: str(formData, "note") || null,
  });
  redirect(flashUrl(BACK, error ? "error" : "ok", error ? (error.code === "23505" ? "That code already exists." : error.message) : `Coupon ${code} created.`));
}

export async function setCouponActive(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("coupons").update({ is_active: str(formData, "to") === "1" }).eq("id", str(formData, "id"));
  redirect(flashUrl(BACK, error ? "error" : "ok", error ? error.message : "Updated."));
}

export async function deleteCoupon(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("coupons").delete().eq("id", str(formData, "id"));
  redirect(flashUrl(BACK, error ? "error" : "ok", error ? error.message : "Coupon deleted."));
}
