import { BRAND } from "./brand";
// Placeholder catalogue. Photos are free Unsplash images used until the soomoo
// shoot is ready (see docs/image-prompts.md). Names, prices and copy are temporary.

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
};

export const photo = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const CATEGORIES: { slug: Category; name: string; note: string; image: string }[] = [
  { slug: "coats", name: "Coats", note: "Long, tailored, warm", image: photo("1539533113208-f6df8cc8b543") },
  { slug: "jackets", name: "Jackets", note: "Puffers, bombers, leather", image: photo("1614031679232-0dae776a72ee") },
  { slug: "hoodies", name: "Hoodies", note: "Heavyweight everyday", image: photo("1615397587950-3cbb55f95b77") },
];

const COAT_SIZES = ["XS", "S", "M", "L", "XL"];

export const PRODUCTS: Product[] = [
  {
    slug: "camel-wool-overcoat",
    name: "Camel Wool Overcoat",
    category: "coats",
    gender: "men",
    price: 320,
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
    price: 340,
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
    price: 240,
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
    slug: "sherpa-denim-jacket",
    name: "Sherpa Denim Jacket",
    category: "jackets",
    gender: "men",
    price: 150,
    colors: [{ name: "Indigo", hex: "#3f5f86" }],
    sizes: COAT_SIZES,
    images: ["/images/products/sherpa-denim-jacket-1.jpg", "/images/products/sherpa-denim-jacket-2.jpg"],
    description: "Classic denim with a warm fleece lining. Wears in, not out.",
    details: ["Cotton denim", "Sherpa lining", "Button front"],
  },
  {
    slug: "leather-flight-jacket",
    name: "Leather Flight Jacket",
    category: "jackets",
    gender: "men",
    price: 340,
    colors: [{ name: "Black", hex: "#1f1f1f" }],
    sizes: COAT_SIZES,
    images: ["/images/products/leather-flight-jacket-1.jpg", "/images/products/leather-flight-jacket-2.jpg"],
    description: "Smooth leather bomber with a collar and two flap pockets.",
    details: ["Leather look", "Ribbed hem", "Flap pockets"],
  },
  {
    slug: "cloud-puffer-black",
    name: "Cloud Puffer",
    category: "jackets",
    gender: "men",
    price: 210,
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
    slug: "navy-light-puffer",
    name: "Navy Light Puffer",
    category: "jackets",
    gender: "men",
    price: 190,
    colors: [
      { name: "Navy", hex: "#26304a" },
      { name: "Black", hex: "#1f1f1f" },
    ],
    sizes: COAT_SIZES,
    images: ["/images/products/navy-light-puffer-1.jpg", "/images/products/navy-light-puffer-2.jpg"],
    description: "Ultra-light quilted jacket that packs small. Stand collar.",
    details: ["Recycled nylon", "Stand collar", "Packable"],
  },
  {
    slug: "field-bomber",
    name: "Field Bomber",
    category: "jackets",
    gender: "unisex",
    price: 180,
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
    price: 360,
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
    price: 95,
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
    price: 90,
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
    price: 85,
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

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const byCategory = (c: Category) => PRODUCTS.filter((p) => p.category === c);
export const formatPrice = (n: number) => `${BRAND.store.currency}${n}`;
export const isCategory = (s: string): s is Category => CATEGORIES.some((c) => c.slug === s);
