import { formatPrice } from "./money";
// STARTER catalogue. When Supabase is connected the shop reads products from the database
// (see catalog.ts); this list is the fallback and the seed the admin can import in one click.
// Prices are PKR, all between Rs 4,500 and Rs 6,000 (BRAND.store.priceMin / priceMax).
// Product photos live in public/images/products.

export type Category = "coats" | "jackets" | "hoodies";
export type Gender = "men" | "women" | "unisex";

export type Product = {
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
  isNew?: boolean;
  inStock?: boolean; // false = shown as sold out (default: in stock)
};

export const photo = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const CATEGORIES: { slug: Category; name: string; note: string; image: string; header: string }[] = [
  { slug: "coats", name: "Coats", note: "Long, tailored, warm", image: "/images/products/camel-sherpa-collar-jacket-1.jpg", header: "/images/looks/jacket05.webp" },
  { slug: "jackets", name: "Jackets", note: "Puffers, bombers, leather", image: "/images/products/black-leather-jacket-1.jpg", header: "/images/looks/jacket03.webp" },
  { slug: "hoodies", name: "Hoodies", note: "Heavyweight everyday", image: "/images/products/sage-hooded-puffer-1.jpg", header: "/images/looks/jacket01.webp" },
];

const SIZES = ["M", "L", "XL"];
// Six photos each: worn front, flat front, flat back, worn back, worn right, worn left.
const shots = (slug: string) => [1, 2, 3, 4, 5, 6].map((n) => `/images/products/${slug}-${n}.jpg`);

export const PRODUCTS: Product[] = [
  {
    slug: "khaki-stripe-bomber",
    name: "Khaki Stripe Bomber",
    category: "jackets",
    gender: "men",
    price: 4500,
    colors: [{ name: "Khaki", hex: "#b39a72" }],
    sizes: SIZES,
    images: shots("khaki-stripe-bomber"),
    description: "A clean khaki bomber with navy stripes on the collar, cuffs and hem.",
    details: ["Navy striped trims", "Piping along the sleeves", "Zip front", "Two zip pockets"],
  },
  {
    slug: "taupe-suede-finish-jacket",
    name: "Taupe Suede-Finish Jacket",
    category: "jackets",
    gender: "men",
    price: 5000,
    colors: [{ name: "Taupe", hex: "#85756a" }],
    sizes: SIZES,
    images: shots("taupe-suede-finish-jacket"),
    description: "A stand collar jacket with a soft suede finish and a stitched chest panel.",
    details: ["Suede finish", "Stand collar", "Zip pockets", "Ribbed cuffs and hem"],
    isNew: true,
  },
  {
    slug: "black-suede-finish-jacket",
    name: "Black Suede-Finish Jacket",
    category: "jackets",
    gender: "men",
    price: 5000,
    colors: [{ name: "Black", hex: "#232323" }],
    sizes: SIZES,
    images: shots("black-suede-finish-jacket"),
    description: "A black stand collar jacket with a soft suede finish and a warm inner collar.",
    details: ["Suede finish", "Stand collar", "Zip pockets", "Ribbed cuffs and hem"],
  },
  {
    slug: "camel-sherpa-collar-jacket",
    name: "Camel Sherpa Collar Jacket",
    category: "jackets",
    gender: "men",
    price: 5600,
    colors: [{ name: "Camel", hex: "#b58e5f" }],
    sizes: SIZES,
    images: shots("camel-sherpa-collar-jacket"),
    description: "A camel jacket with a cream sherpa collar and two flap chest pockets.",
    details: ["Sherpa collar", "Two flap chest pockets", "Zip front", "Ribbed cuffs and hem"],
    isNew: true,
  },
  {
    slug: "navy-padded-bomber",
    name: "Navy Padded Bomber",
    category: "jackets",
    gender: "men",
    price: 4700,
    colors: [{ name: "Navy", hex: "#2b3450" }],
    sizes: SIZES,
    images: shots("navy-padded-bomber"),
    description: "A padded navy bomber with a stand collar. Warm and easy to wear every day.",
    details: ["Padded", "Stand collar", "Two zip pockets", "Ribbed cuffs and hem"],
  },
  {
    slug: "espresso-stand-collar-bomber",
    name: "Espresso Stand Collar Bomber",
    category: "jackets",
    gender: "men",
    price: 4700,
    colors: [{ name: "Espresso", hex: "#40302d" }],
    sizes: SIZES,
    images: shots("espresso-stand-collar-bomber"),
    description: "A dark brown bomber with a stand collar, warm inner collar and stitched pockets.",
    details: ["Stand collar", "Warm inner collar", "Two zip pockets", "Ribbed cuffs and hem"],
  },
  {
    slug: "stone-stand-collar-bomber",
    name: "Stone Stand Collar Bomber",
    category: "jackets",
    gender: "men",
    price: 4700,
    colors: [{ name: "Stone", hex: "#c2b8a8" }],
    sizes: SIZES,
    images: shots("stone-stand-collar-bomber"),
    description: "A stone beige bomber with a dark contrast zip and a stand collar.",
    details: ["Contrast zip", "Stand collar", "Two zip pockets", "Ribbed cuffs and hem"],
  },
  {
    slug: "cream-sherpa-collar-jacket",
    name: "Cream Sherpa Collar Jacket",
    category: "jackets",
    gender: "men",
    price: 5700,
    colors: [{ name: "Cream", hex: "#d8cab4" }],
    sizes: SIZES,
    images: shots("cream-sherpa-collar-jacket"),
    description: "A cream jacket with a suede finish and a matching sherpa collar.",
    details: ["Suede finish", "Sherpa collar", "Two side pockets", "Ribbed cuffs and hem"],
  },
  {
    slug: "olive-sherpa-collar-jacket",
    name: "Olive Sherpa Collar Jacket",
    category: "jackets",
    gender: "men",
    price: 5700,
    colors: [{ name: "Olive", hex: "#6b6350" }],
    sizes: SIZES,
    images: shots("olive-sherpa-collar-jacket"),
    description: "An olive jacket with a suede finish and a cream sherpa collar.",
    details: ["Suede finish", "Sherpa collar", "Two side pockets", "Ribbed cuffs and hem"],
    isNew: true,
  },
  {
    slug: "grey-heathered-bomber",
    name: "Grey Heathered Bomber",
    category: "jackets",
    gender: "men",
    price: 4900,
    colors: [{ name: "Heather grey", hex: "#77706a" }],
    sizes: SIZES,
    images: shots("grey-heathered-bomber"),
    description: "A textured grey bomber with a clean front and black zips.",
    details: ["Heathered texture", "Bomber collar", "Two zip pockets", "Ribbed cuffs and hem"],
  },
  {
    slug: "sage-fur-collar-jacket",
    name: "Sage Fur Collar Jacket",
    category: "jackets",
    gender: "men",
    price: 5300,
    colors: [{ name: "Sage", hex: "#9aa59c" }],
    sizes: SIZES,
    images: shots("sage-fur-collar-jacket"),
    description: "A light sage jacket with a soft grey pile collar.",
    details: ["Soft pile collar", "Zip front", "Two zip pockets", "Elastic cuffs and hem"],
  },
  {
    slug: "navy-black-fur-collar-jacket",
    name: "Navy & Black Fur Collar Jacket",
    category: "jackets",
    gender: "men",
    price: 5300,
    colors: [{ name: "Navy", hex: "#29324b" }],
    sizes: SIZES,
    images: shots("navy-black-fur-collar-jacket"),
    description: "A navy jacket with a black pile collar and zip details on the chest.",
    details: ["Soft pile collar", "Chest zip details", "Two zip pockets", "Elastic cuffs and hem"],
  },
  {
    slug: "khaki-fur-collar-jacket",
    name: "Khaki Fur Collar Jacket",
    category: "jackets",
    gender: "men",
    price: 5300,
    colors: [{ name: "Khaki", hex: "#8f7a50" }],
    sizes: SIZES,
    images: shots("khaki-fur-collar-jacket"),
    description: "A khaki jacket with a dark navy pile collar.",
    details: ["Soft pile collar", "Zip front", "Two side pockets", "Elastic cuffs and hem"],
  },
  {
    slug: "navy-grey-fur-collar-jacket",
    name: "Navy & Grey Fur Collar Jacket",
    category: "jackets",
    gender: "men",
    price: 5300,
    colors: [{ name: "Navy", hex: "#29324b" }],
    sizes: SIZES,
    images: shots("navy-grey-fur-collar-jacket"),
    description: "A navy jacket with a soft grey pile collar.",
    details: ["Soft pile collar", "Zip front", "Two zip pockets", "Elastic cuffs and hem"],
  },
  {
    slug: "khaki-ribbed-bomber",
    name: "Khaki Ribbed Bomber",
    category: "jackets",
    gender: "men",
    price: 4500,
    colors: [{ name: "Khaki", hex: "#75674c" }],
    sizes: SIZES,
    images: shots("khaki-ribbed-bomber"),
    description: "A textured khaki bomber with a simple shape and black zip pockets.",
    details: ["Ribbed texture", "Bomber collar", "Two zip pockets", "Ribbed cuffs and hem"],
  },
  {
    slug: "camel-ribbed-bomber",
    name: "Camel Ribbed Bomber",
    category: "jackets",
    gender: "men",
    price: 4600,
    colors: [{ name: "Camel", hex: "#a87740" }],
    sizes: SIZES,
    images: shots("camel-ribbed-bomber"),
    description: "A camel bomber with a fine vertical rib and a round chest patch.",
    details: ["Vertical rib texture", "Chest patch", "Two zip pockets", "Ribbed cuffs and hem"],
  },
  {
    slug: "beige-sherpa-collar-jacket",
    name: "Beige Sherpa Collar Jacket",
    category: "jackets",
    gender: "men",
    price: 5900,
    colors: [{ name: "Beige", hex: "#a8937f" }],
    sizes: SIZES,
    images: shots("beige-sherpa-collar-jacket"),
    description: "A beige jacket with a suede finish, a sherpa collar and zips on the chest and cuffs.",
    details: ["Suede finish", "Sherpa collar", "Chest zip pockets", "Zip cuffs"],
  },
  {
    slug: "black-leather-jacket",
    name: "Black Leather Jacket",
    category: "jackets",
    gender: "men",
    price: 6000,
    colors: [{ name: "Black", hex: "#1b1b1b" }],
    sizes: SIZES,
    images: shots("black-leather-jacket"),
    description: "A smooth black leather jacket with a classic collar and a quilted lining.",
    details: ["Smooth leather finish", "Classic collar", "Quilted lining", "Elastic cuffs and hem"],
    isNew: true,
  },
  {
    slug: "grey-plaid-jacket",
    name: "Grey Plaid Jacket",
    category: "jackets",
    gender: "men",
    price: 5100,
    colors: [{ name: "Grey", hex: "#75767b" }],
    sizes: SIZES,
    images: shots("grey-plaid-jacket"),
    description: "A grey plaid jacket with a stand collar and striped ribbed trims.",
    details: ["Plaid pattern", "Stand collar", "Two zip pockets", "Striped ribbed trims"],
    isNew: true,
  },
  {
    slug: "sage-hooded-puffer",
    name: "Sage Hooded Puffer",
    category: "jackets",
    gender: "men",
    price: 5200,
    colors: [{ name: "Sage", hex: "#97a18c" }],
    sizes: SIZES,
    images: shots("sage-hooded-puffer"),
    description: "A quilted sage puffer with a hood and a zip chest pocket.",
    details: ["Quilted", "Hooded", "Zip chest pocket", "Two side pockets"],
    isNew: true,
  },
];

export const HERO_IMAGES = {
  portrait: `https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1100&h=1300&q=80`,
  him: photo("1619603364904-c0498317e145", 2000),
  him2: photo("1619603364937-8d7af41ef206", 2000),
    snow: photo("1638109879135-285a7b8b5924", 2400),
  lb: "/images/products/lookbook.jpg",
  hoodie: photo("1578768079052-aa76e52ff62e", 2000),
};

export const LOOKBOOK = [
  photo("1611747582190-feff22542ba1"),
  photo("1619603364937-8d7af41ef206"),
  photo("1759852909538-57985f691821"),
  photo("1578768079052-aa76e52ff62e"),
  photo("1790802222952-eb7e610de0d1"),
  photo("1551318181-655e9748c0a6"),
  photo("1611747581637-a4c0993020ad"),
  photo("1508216310976-c518daae0cdc"),
  photo("1737508945707-ebdccee97cc5"),
];

// Pure helpers that work on any list of products (starter or from the database), safe in client components.
export const bySlug = (list: Product[], slug: string) => list.find((p) => p.slug === slug);
export const inCategory = (list: Product[], c: Category) => list.filter((p) => p.category === c);
export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const byCategory = (c: Category) => PRODUCTS.filter((p) => p.category === c);
export { formatPrice };
export const isCategory = (s: string): s is Category => CATEGORIES.some((c) => c.slug === s);
