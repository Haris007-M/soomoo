import { BRAND } from "./brand";
import { formatPrice } from "./money";

// Site-wide constants. Set NEXT_PUBLIC_SITE_URL to the real domain before launch (used for canonical links,
// social tags, sitemap.xml and structured data). The default below is a placeholder.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://soomoo.example").replace(/\/$/, "");
export const SITE_NAME: string = BRAND.name;
export const SITE_DESCRIPTION: string = BRAND.description;

export const KEYWORDS = {
  home: ["soomoo", "minimal outerwear", "wool coats", "puffer jackets", "heavyweight hoodies", "mens coats", "winter coats", "jackets", "hoodies", "capsule wardrobe"],
  shop: ["shop coats", "shop jackets", "shop hoodies", "wool overcoat", "puffer jacket", "leather jacket", "heavyweight hoodie", "mens outerwear", "soomoo"],
  product: ["soomoo coat", "soomoo jacket", "soomoo hoodie", "buy winter coat online", "outerwear sizes", "wool coat", "puffer jacket"],
  lookbook: ["lookbook", "winter 2026 outfits", "coat outfits", "jacket outfits", "hoodie outfits", "minimal style", "soomoo"],
  about: ["about soomoo", "outerwear brand", "minimal clothing", "made to last", "quiet design", "better fabric"],
  contact: ["contact soomoo", "customer support", "order help", "sizing help", "returns help"],
  blog: ["outerwear blog", "how to choose a winter coat", "wool coat vs puffer", "heavyweight hoodie guide", "wool coat care", "soomoo journal"],
  faq: ["soomoo faq", "shipping questions", "returns policy", "sizing questions", "coat care"],
  shipping: ["shipping and returns", `free shipping over ${formatPrice(BRAND.store.freeShippingOver)}`, "30 day returns", "delivery times", "express delivery"],
  size: ["size guide", "coat sizes", "jacket sizes", "hoodie sizes", "chest waist length chart"],
  privacy: ["privacy policy", "data protection", "cookies", "soomoo privacy"],
  terms: ["terms and conditions", "terms of sale", "soomoo terms"],
};
