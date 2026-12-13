import { formatPrice } from "./money";
// STARTER catalogue. When Supabase is connected the shop reads products from the database
// (see catalog.ts); this list is the fallback and the seed the admin can import in one click.
// Prices are PKR placeholders, all between Rs 4,000 and Rs 5,000 (BRAND.store.priceMin / priceMax).
// Photos are free Unsplash images used until the soomoo shoot is ready (see docs/image-prompts.md).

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
  { slug: "coats", name: "Coats", note: "Long, tailored, warm", image: photo("1539533113208-f6df8cc8b543"), header: "/images/looks/look03.webp" },
  { slug: "jackets", name: "Jackets", note: "Puffers, bombers, leather", image: photo("1614031679232-0dae776a72ee"), header: "/images/looks/look06.webp" },
  { slug: "hoodies", name: "Hoodies", note: "Heavyweight everyday", image: photo("1615397587950-3cbb55f95b77"), header: "/images/looks/look01.webp" },
];

const COAT_SIZES = ["XS", "S", "M", "L", "XL"];

export const PRODUCTS: Product[] = [
  {
    slug: "camel-wool-overcoat",
    name: "Camel Wool Overcoat",
    category: "coats",
    gender: "men",
    price: 4850,
    colors: [
      { name: "Camel", hex: "#b38c62" },
      { name: "Charcoal", hex: "#3a3a3a" },
    ],
    sizes: COAT_SIZES,
    images: [photo("1619603364904-c0498317e145"), photo("1619603364937-8d7af41ef206")],
    description: "A single-breasted overcoat in a soft wool blend. Cut long and straight to sit over knitwear.",
    details: ["Wool blend", "Notch lapel", "Two flap pockets", "Fully lined"],
    isNew: true,
  },
  {
    slug: "ivory-overcoat",
    name: "Ivory Overcoat",
    category: "coats",
    gender: "men",
    price: 4950,
    colors: [
      { name: "Ivory", hex: "#e8e2d6" },
      { name: "Black", hex: "#1f1f1f" },
    ],
    sizes: COAT_SIZES,
    images: [photo("1638109879135-285a7b8b5924"), photo("1737508945707-ebdccee97cc5")],
    description: "A clean ivory overcoat with a relaxed shoulder. Made to be the lightest thing in a winter outfit.",
    details: ["Wool blend", "Relaxed fit", "Hidden button placket", "Fully lined"],
  },
  {
    slug: "camel-wool-shacket",
    name: "Camel Wool Shacket",
    category: "coats",
    gender: "men",
    price: 4550,
    colors: [
      { name: "Camel", hex: "#b38c62" },
      { name: "Black", hex: "#1f1f1f" },
    ],
    sizes: COAT_SIZES,
    images: ["/images/products/camel-wool-shacket-1.jpg", "/images/products/camel-wool-shacket-2.jpg"],
    description: "A shirt-jacket cut in soft wool. Snap front and two big pockets.",
    details: ["Wool blend", "Snap front", "Patch pockets"],
    isNew: true,
  },
  {
    slug: "utility-fleece-jacket",
    name: "Utility Fleece Jacket",
    category: "jackets",
    gender: "men",
    price: 4050,
    colors: [{ name: "Charcoal", hex: "#3a3a3a" }],
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/products/utility-fleece-jacket-1.jpg", "/images/products/utility-fleece-jacket-2.jpg"],
    description: "Warm fleece with four big pockets and a stand collar. Easy to layer.",
    details: ["Recycled fleece", "Four pockets", "Elastic cuffs"],
  },
  {
    slug: "classic-bomber-jacket",
    name: "Classic Bomber Jacket",
    category: "jackets",
    gender: "men",
    price: 4200,
    colors: [{ name: "Olive", hex: "#4f5a3e" }],
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/products/classic-bomber-jacket-1.jpg", "/images/products/classic-bomber-jacket-2.jpg"],
    description: "The everyday bomber in a soft matte shell, with ribbed collar, cuffs and hem.",
    details: ["Matte shell", "Ribbed trims", "Zip front"],
  },
  {
    slug: "puffer-jacket",
    name: "Puffer Jacket",
    category: "jackets",
    gender: "men",
    price: 4400,
    colors: [{ name: "Navy", hex: "#2d3a56" }],
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/products/puffer-jacket-1.jpg", "/images/products/puffer-jacket-2.jpg"],
    description: "Lightweight quilted puffer with a stand collar. Warm without the weight.",
    details: ["Recycled nylon", "Quilted fill", "Stand collar"],
  },
  {
    slug: "sherpa-lined-denim-jacket",
    name: "Sherpa Lined Denim Jacket",
    category: "jackets",
    gender: "men",
    price: 4250,
    colors: [{ name: "Indigo", hex: "#3f5f86" }],
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/products/sherpa-lined-denim-jacket-1.jpg", "/images/products/sherpa-lined-denim-jacket-2.jpg"],
    description: "Classic denim with a warm sherpa collar and lining. Wears in, not out.",
    details: ["Cotton denim", "Sherpa lining", "Button front"],
  },
  {
    slug: "stand-collar-bomber",
    name: "Stand Collar Bomber",
    category: "jackets",
    gender: "men",
    price: 4250,
    colors: [{ name: "Taupe", hex: "#8c7b6b" }],
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/products/stand-collar-bomber-1.jpg", "/images/products/stand-collar-bomber-2.jpg"],
    description: "A clean bomber with a stand collar and no extra detail.",
    details: ["Soft shell", "Stand collar", "Ribbed hem"],
  },
  {
    slug: "leather-flight-jacket",
    name: "Leather Flight Jacket",
    category: "jackets",
    gender: "men",
    price: 4950,
    colors: [{ name: "Dark brown", hex: "#3b2a24" }],
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/products/leather-flight-jacket-1.jpg", "/images/products/leather-flight-jacket-2.jpg"],
    description: "Smooth leather flight jacket with a collar and two flap pockets.",
    details: ["Leather", "Ribbed hem", "Flap pockets"],
  },
  {
    slug: "leather-biker-racer-jacket",
    name: "Leather Biker Racer Jacket",
    category: "jackets",
    gender: "men",
    price: 4850,
    colors: [{ name: "Black", hex: "#1f1f1f" }],
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/products/leather-biker-racer-jacket-1.jpg", "/images/products/leather-biker-racer-jacket-2.jpg"],
    description: "A slim racer jacket in soft black leather. Clean collar, zip pocket.",
    details: ["Leather", "Racer collar", "Zip pockets"],
  },
  {
    slug: "varsity-jacket",
    name: "Varsity Jacket",
    category: "jackets",
    gender: "men",
    price: 4150,
    colors: [{ name: "Sky blue", hex: "#7aa5d6" }],
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/products/varsity-jacket-1.jpg", "/images/products/varsity-jacket-2.jpg", "/images/products/varsity-jacket-3.jpg"],
    description: "A classic varsity jacket in soft fleece with contrast sleeves, snap front and embroidered chest numbers.",
    details: ["Cotton fleece", "Snap front", "Ribbed collar, cuffs and hem", "Embroidered chest"],
  },
  {
    slug: "cloud-puffer-black",
    name: "Cloud Puffer",
    category: "jackets",
    gender: "men",
    price: 4450,
    colors: [
      { name: "Black", hex: "#1f1f1f" },
      { name: "Olive", hex: "#5f6650" },
    ],
    sizes: COAT_SIZES,
    images: [photo("1614031679232-0dae776a72ee"), photo("1551318181-655e9748c0a6")],
    description: "A lightweight quilted puffer that packs down small and keeps the cold out.",
    details: ["Recycled nylon shell", "Synthetic down fill", "Two-way zip", "Packable"],
    isNew: true,
  },
  {
    slug: "field-bomber",
    name: "Field Bomber",
    category: "jackets",
    gender: "unisex",
    price: 4350,
    colors: [
      { name: "Rust", hex: "#a0573a" },
      { name: "Olive", hex: "#4f5a3e" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [photo("1591047139829-d91aecb6caea"), photo("1629353689974-af4d5c70440f")],
    description: "A classic bomber with ribbed trims and a soft satin finish.",
    details: ["Satin shell", "Ribbed collar and cuffs", "Sleeve pocket", "Quilted lining"],
  },
  {
    slug: "leather-moto",
    name: "Leather Moto",
    category: "jackets",
    gender: "men",
    price: 5000,
    colors: [{ name: "Brown", hex: "#6b4429" }],
    sizes: ["S", "M", "L", "XL"],
    images: [photo("1614252369475-531eba835eb1"), photo("1771310961655-b1f044b227ab")],
    description: "A soft leather jacket that gets better with every wear.",
    details: ["Lamb leather", "Snap collar", "Zip pockets", "Cotton lining"],
  },
  {
    slug: "heavy-hoodie-rust",
    name: "Heavy Hoodie",
    category: "hoodies",
    gender: "unisex",
    price: 4050,
    colors: [
      { name: "Rust", hex: "#8a5a40" },
      { name: "Stone", hex: "#9b948a" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [photo("1578768079052-aa76e52ff62e"), photo("1611817757591-c3f345024273")],
    description: "A 480 gsm brushed-back hoodie with a deep hood and a boxy fit.",
    details: ["Heavyweight cotton fleece", "Boxy fit", "Double-layer hood", "Kangaroo pocket"],
    isNew: true,
  },
  {
    slug: "everyday-hoodie-grey",
    name: "Everyday Hoodie",
    category: "hoodies",
    gender: "men",
    price: 4000,
    colors: [
      { name: "Heather", hex: "#a8a6a0" },
      { name: "White", hex: "#f2f0ec" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [photo("1564557287817-3785e38ec1f5"), photo("1615397587950-3cbb55f95b77")],
    description: "The one you reach for every day. Soft, regular fit, made to be lived in.",
    details: ["Cotton fleece", "Regular fit", "Flat drawcords", "Ribbed hem"],
  },
  {
    slug: "black-zip-hoodie",
    name: "Black Zip Hoodie",
    category: "hoodies",
    gender: "men",
    price: 4000,
    colors: [{ name: "Black", hex: "#1f1f1f" }],
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/products/black-zip-hoodie-1.jpg", "/images/products/black-zip-hoodie-2.jpg"],
    description: "Heavy cotton zip hoodie, clean and simple.",
    details: ["Cotton fleece", "Full zip", "Kangaroo pocket"],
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
