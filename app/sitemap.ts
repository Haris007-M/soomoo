import type { MetadataRoute } from "next";
import { POSTS } from "./lib/blog";
import { getProducts } from "./lib/catalog";
import { CATEGORIES } from "./lib/products";
import { SITE_URL } from "./lib/site";

// Fixed dates (no clock reads) so the file builds ahead of time. Update when the content changes.
const UPDATED = "2026-12-03";

const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"], lastModified = UPDATED) => ({
  url: `${SITE_URL}${path}`,
  lastModified,
  changeFrequency,
  priority,
});

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const PRODUCTS = await getProducts();
  return [
    page("", 1, "weekly"),
    page("/shop", 0.9, "weekly"),
    ...CATEGORIES.map((c) => page(`/shop/${c.slug}`, 0.8, "weekly")),
    ...PRODUCTS.map((p) => page(`/product/${p.slug}`, 0.7, "weekly")),
    page("/lookbook", 0.6, "monthly"),
    page("/blog", 0.7, "weekly"),
    ...POSTS.map((p) => page(`/blog/${p.slug}`, 0.6, "monthly", p.date)),
    page("/about", 0.5, "yearly"),
    page("/contact", 0.5, "yearly"),
    page("/faq", 0.5, "monthly"),
    page("/shipping", 0.5, "monthly"),
    page("/size-guide", 0.5, "monthly"),
    page("/privacy", 0.3, "yearly"),
    page("/terms", 0.3, "yearly"),
  ];
}
