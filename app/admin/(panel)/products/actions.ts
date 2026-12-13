"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "../../../lib/supabase/auth";
import { BRAND } from "../../../lib/brand";
import { formatPrice } from "../../../lib/money";
import { PRODUCTS } from "../../../lib/products";
import { flashUrl, int, str } from "../../_ui";

const CATEGORIES = ["coats", "jackets", "hoodies"];
const GENDERS = ["men", "women", "unisex"];
const lines = (s: string) => s.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

function parseColors(text: string) {
  return lines(text).map((l) => {
    const m = l.match(/^(.*?)\s*(#[0-9a-fA-F]{3,8})?$/);
    return { name: (m?.[1] || l).trim(), hex: m?.[2] ?? "#888888" };
  });
}

export async function saveProduct(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = str(formData, "id");
  const back = id ? `/admin/products/${id}` : "/admin/products/new";

  const name = str(formData, "name");
  const slug = slugify(str(formData, "slug") || name);
  const category = str(formData, "category");
  const gender = str(formData, "gender");
  const price = int(formData, "price", -1);
  if (!name) redirect(flashUrl(back, "error", "Give the product a name."));
  if (!slug) redirect(flashUrl(back, "error", "The web address (slug) is empty."));
  if (!CATEGORIES.includes(category)) redirect(flashUrl(back, "error", "Pick a category."));
  if (!GENDERS.includes(gender)) redirect(flashUrl(back, "error", "Pick who it is for."));
  const { priceMin, priceMax } = BRAND.store;
  if (price < priceMin || price > priceMax) redirect(flashUrl(back, "error", `The price must be between ${formatPrice(priceMin)} and ${formatPrice(priceMax)}.`));

  const sizes = [...new Set(str(formData, "sizes").split(/[,\s]+/).map((s) => s.trim().toUpperCase()).filter(Boolean))];
  const colors = parseColors(str(formData, "colors"));
  const images = lines(str(formData, "images"));
  if (sizes.length === 0) redirect(flashUrl(back, "error", "Add at least one size, for example: S, M, L, XL."));
  if (colors.length === 0) redirect(flashUrl(back, "error", "Add at least one colour, for example: Camel #b38c62."));
  if (images.length === 0) redirect(flashUrl(back, "error", "Add at least one photo."));

  const row = {
    slug,
    name,
    category,
    gender,
    price,
    colors,
    sizes,
    images,
    description: str(formData, "description"),
    details: lines(str(formData, "details")),
    is_new: formData.get("is_new") === "on",
    in_stock: formData.get("in_stock") === "on",
    is_active: formData.get("is_active") === "on",
    sort: int(formData, "sort", 0),
  };

  const { error } = id ? await supabase.from("products").update(row).eq("id", id) : await supabase.from("products").insert(row);
  if (error) {
    redirect(flashUrl(back, "error", error.code === "23505" ? "Another product already uses that web address (slug)." : `Could not save: ${error.message}`));
  }
  updateTag("catalog");
  redirect(flashUrl("/admin/products", "ok", `Saved “${name}”.`));
}

export async function setProductActive(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("products").update({ is_active: str(formData, "to") === "1" }).eq("id", str(formData, "id"));
  updateTag("catalog");
  redirect(flashUrl("/admin/products", error ? "error" : "ok", error ? error.message : "Updated."));
}

export async function deleteProduct(formData: FormData) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("products").delete().eq("id", str(formData, "id"));
  updateTag("catalog");
  redirect(flashUrl("/admin/products", error ? "error" : "ok", error ? error.message : "Product deleted."));
}

// One-click: copy the starter catalogue (app/lib/products.ts) into the database. Skips slugs that already exist.
export async function importStarter() {
  const { supabase } = await requireAdmin();
  const { data: existing } = await supabase.from("products").select("slug");
  const have = new Set((existing ?? []).map((r) => r.slug));
  const rows = PRODUCTS.filter((p) => !have.has(p.slug)).map((p, i) => ({
    slug: p.slug,
    name: p.name,
    category: p.category,
    gender: p.gender,
    price: p.price,
    colors: p.colors,
    sizes: p.sizes,
    images: p.images,
    description: p.description,
    details: p.details,
    is_new: !!p.isNew,
    in_stock: true,
    is_active: true,
    sort: i,
  }));
  if (rows.length === 0) redirect(flashUrl("/admin/products", "ok", "Everything from the starter catalogue is already there."));
  const { error } = await supabase.from("products").insert(rows);
  updateTag("catalog");
  redirect(flashUrl("/admin/products", error ? "error" : "ok", error ? `Import failed: ${error.message}` : `Imported ${rows.length} products.`));
}
