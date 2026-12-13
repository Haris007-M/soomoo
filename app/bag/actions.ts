"use server";

import { BRAND } from "../lib/brand";
import { bySlug, getProducts } from "../lib/catalog";
import { formatPrice, shippingFor } from "../lib/money";
import { hasServiceKey, hasSupabase } from "../lib/supabase/env";
import { serviceClient } from "../lib/supabase/admin";
import { publicClient } from "../lib/supabase/public";

export type CartLine = { slug: string; color: string; size: string; qty: number };
export type CheckoutInput = {
  name: string;
  phone: string;
  city: string;
  address: string;
  coupon?: string;
  source?: string;
  lines: CartLine[];
};
export type CouponCheck = { valid: boolean; message: string; discount: number };
export type CheckoutResult =
  | { ok: true; orderNo: number | null; saved: boolean; total: number; waUrl: string }
  | { ok: false; error: string };

const clean = (s: unknown, max: number) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, max);

// Used by the "Apply" button in the bag. Only previews the discount; placeOrder checks it again.
export async function checkCoupon(code: string, subtotal: number): Promise<CouponCheck> {
  const c = clean(code, 40).toUpperCase();
  if (!c) return { valid: false, message: "Enter a code.", discount: 0 };
  if (!hasSupabase()) return { valid: false, message: "Discount codes are not available yet.", discount: 0 };
  const { data, error } = await publicClient().rpc("validate_coupon", { p_code: c, p_subtotal: Math.max(0, Math.round(subtotal)) });
  if (error || !data?.[0]) return { valid: false, message: "We couldn't check that code. Try again.", discount: 0 };
  const r = data[0] as CouponCheck;
  return { valid: !!r.valid, message: r.message, discount: Number(r.discount) || 0 };
}

export async function placeOrder(input: CheckoutInput): Promise<CheckoutResult> {
  const name = clean(input.name, 80);
  const phone = clean(input.phone, 25);
  const city = clean(input.city, 60);
  const address = clean(input.address, 300);
  if (name.length < 2) return { ok: false, error: "Please enter your full name." };
  if (phone.replace(/\D/g, "").length < 10) return { ok: false, error: "Please enter a valid phone number." };
  if (city.length < 2) return { ok: false, error: "Please enter your city." };
  if (address.length < 8) return { ok: false, error: "Please enter your full address." };
  if (!Array.isArray(input.lines) || input.lines.length === 0 || input.lines.length > 50) return { ok: false, error: "Your bag is empty." };

  // Prices always come from the server catalogue, never from the browser.
  const catalogue = await getProducts();
  const items: { slug: string; name: string; color: string; size: string; qty: number; price: number }[] = [];
  for (const l of input.lines) {
    const p = bySlug(catalogue, String(l.slug));
    const qty = Math.round(Number(l.qty));
    if (!p) return { ok: false, error: "One of the pieces in your bag is no longer available. Please remove it and try again." };
    if (p.inStock === false) return { ok: false, error: `${p.name} is sold out. Please remove it from your bag.` };
    if (!p.colors.some((c) => c.name === l.color) || !p.sizes.includes(l.size) || !(qty >= 1 && qty <= 20)) {
      return { ok: false, error: `Please check the colour and size of ${p.name}.` };
    }
    items.push({ slug: p.slug, name: p.name, color: l.color, size: l.size, qty, price: p.price });
  }

  const subtotal = items.reduce((n, i) => n + i.price * i.qty, 0);
  const shipping = shippingFor(subtotal);
  const canSave = hasServiceKey();

  // Coupon: redeem counts the use atomically in the database.
  const code = clean(input.coupon, 40).toUpperCase();
  let discount = 0;
  let redeemed = false;
  if (code) {
    if (!canSave) return { ok: false, error: "Discount codes are not available yet." };
    const { data, error } = await serviceClient().rpc("redeem_coupon", { p_code: code, p_subtotal: subtotal });
    const r = data?.[0] as CouponCheck | undefined;
    if (error || !r?.valid) return { ok: false, error: r?.message ?? "We couldn't apply that code. Remove it or try again." };
    discount = Math.min(Number(r.discount) || 0, subtotal);
    redeemed = true;
  }
  const total = subtotal - discount + shipping;

  // Save the order. If saving fails we still let the customer order on WhatsApp so a sale is never lost.
  let orderNo: number | null = null;
  if (canSave) {
    const db = serviceClient();
    const { data, error } = await db
      .from("orders")
      .insert({
        customer_name: name,
        phone,
        city,
        address,
        items,
        subtotal,
        shipping,
        discount,
        total,
        coupon_code: redeemed ? code : null,
        source: clean(input.source, 60) || null,
      })
      .select("order_no")
      .single();
    if (error) {
      console.error("placeOrder: could not save the order", error);
      if (redeemed) {
        // Give the coupon use back, since no order was recorded.
        const { data: c } = await db.from("coupons").select("used_count").eq("code", code).maybeSingle();
        if (c) await db.from("coupons").update({ used_count: Math.max(0, c.used_count - 1) }).eq("code", code);
      }
      return { ok: true, orderNo: null, saved: false, total, waUrl: whatsappUrl({ orderNo: null, items, subtotal, shipping, discount, total, code: "", name, phone, city, address }) };
    }
    orderNo = Number(data.order_no);
  }

  return { ok: true, orderNo, saved: orderNo !== null, total, waUrl: whatsappUrl({ orderNo, items, subtotal, shipping, discount, total, code: redeemed ? code : "", name, phone, city, address }) };
}

function whatsappUrl(o: {
  orderNo: number | null;
  items: { name: string; color: string; size: string; qty: number; price: number }[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  code: string;
  name: string;
  phone: string;
  city: string;
  address: string;
}) {
  const lines = o.items.map((r, n) => `${n + 1}. ${r.name} (${r.color}, ${r.size}) x ${r.qty} = ${formatPrice(r.price * r.qty)}`);
  const text = [
    o.orderNo ? `New order #${o.orderNo} from the soomoo website` : "New order from the soomoo website",
    "",
    ...lines,
    "",
    `Subtotal: ${formatPrice(o.subtotal)}`,
    ...(o.discount ? [`Discount${o.code ? ` (${o.code})` : ""}: -${formatPrice(o.discount)}`] : []),
    `Shipping: ${o.shipping ? formatPrice(o.shipping) : "Free"}`,
    `Total: ${formatPrice(o.total)}`,
    "",
    `Name: ${o.name}`,
    `Phone: ${o.phone}`,
    `City: ${o.city}`,
    `Address: ${o.address}`,
  ].join("\n");
  return `https://wa.me/${BRAND.store.whatsapp}?text=${encodeURIComponent(text)}`;
}
