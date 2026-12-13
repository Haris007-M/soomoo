import { cacheLife, cacheTag } from "next/cache";
import { PRODUCTS, type Category, type Gender, type Product } from "./products";
import { hasSupabase } from "./supabase/env";
import { publicClient } from "./supabase/public";

// What the storefront reads. Products, announcements, banners and social links come from Supabase
// when it is connected, and the shop falls back to the starter catalogue (products.ts) when it is not,
// when the products table is still empty, or if Supabase is unreachable. Results are cached; saving in
// the admin calls updateTag() with the matching tag, so changes appear straight away.

export type Announcement = { id: string; kind: "bar" | "popup"; message: string; link_label: string | null; link_url: string | null };
export type Banner = { id: string; placement: "home_banner" | "shop_top" | "bag_top"; title: string | null; image_url: string; link_url: string | null };
// Stored in an announcement instead of a real link when its button should open the WhatsApp channel from Settings.
export const CHANNEL_TOKEN = "@channel";

export type Socials = { instagram?: string; tiktok?: string; facebook?: string; youtube?: string; whatsapp_channel?: string };

type ProductRow = {
  slug: string;
  name: string;
  category: Category;
  gender: Gender;
  price: number;
  colors: { name: string; hex: string }[];
  sizes: string[];
  images: string[];
  description: string;
  details: string[];
  is_new: boolean;
  in_stock: boolean;
};

export const rowToProduct = (r: ProductRow): Product => ({
  slug: r.slug,
  name: r.name,
  category: r.category,
  gender: r.gender,
  price: r.price,
  colors: r.colors?.length ? r.colors : [{ name: "Default", hex: "#1f1f1f" }],
  sizes: r.sizes?.length ? r.sizes : ["M"],
  images: r.images ?? [],
  description: r.description ?? "",
  details: r.details ?? [],
  isNew: r.is_new,
  inStock: r.in_stock,
});

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("catalog");
  if (!hasSupabase()) return PRODUCTS;
  try {
    const { data, error } = await publicClient().from("products").select("*").eq("is_active", true).order("sort", { ascending: true }).order("created_at", { ascending: true });
    if (error) throw error;
    return data && data.length ? (data as ProductRow[]).map(rowToProduct) : PRODUCTS;
  } catch (e) {
    console.error("getProducts: using the starter catalogue", e);
    return PRODUCTS;
  }
}

export async function getAnnouncements(): Promise<Announcement[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("announcements");
  if (!hasSupabase()) return [];
  try {
    const { data, error } = await publicClient().from("announcements").select("id, kind, message, link_label, link_url").order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as Announcement[];
  } catch (e) {
    console.error("getAnnouncements failed", e);
    return [];
  }
}

export async function getBanners(): Promise<Banner[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("banners");
  if (!hasSupabase()) return [];
  try {
    const { data, error } = await publicClient().from("banners").select("id, placement, title, image_url, link_url").order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as Banner[];
  } catch (e) {
    console.error("getBanners failed", e);
    return [];
  }
}

export async function getSocials(): Promise<Socials> {
  "use cache";
  cacheLife("minutes");
  cacheTag("settings");
  if (!hasSupabase()) return {};
  try {
    const { data, error } = await publicClient().from("site_settings").select("value").eq("key", "socials").maybeSingle();
    if (error) throw error;
    return (data?.value ?? {}) as Socials;
  } catch (e) {
    console.error("getSocials failed", e);
    return {};
  }
}

export { bySlug, inCategory } from "./products";
