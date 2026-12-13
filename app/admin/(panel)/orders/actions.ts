"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "../../../lib/supabase/auth";
import { flashUrl, STATUSES, str } from "../../_ui";

export async function setOrderStatus(formData: FormData) {
  const { supabase } = await requireAdmin();
  const status = str(formData, "status");
  const back = str(formData, "back") || "/admin/orders";
  if (!(STATUSES as readonly string[]).includes(status)) redirect(flashUrl(back.split("?")[0], "error", "Unknown status."));
  const { error } = await supabase.from("orders").update({ status }).eq("id", str(formData, "id"));
  redirect(flashUrl(back.split("?")[0], error ? "error" : "ok", error ? error.message : `Order marked ${status}.`));
}

export async function saveOrderNote(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("orders").update({ notes: str(formData, "notes") || null }).eq("id", str(formData, "id"));
  redirect(flashUrl("/admin/orders", error ? "error" : "ok", error ? error.message : "Note saved."));
}
