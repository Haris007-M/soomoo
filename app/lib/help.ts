import { BRAND } from "./brand";
import { formatPrice } from "./money";

// Copy for the help pages (FAQ, size guide). Placeholder policies: replace with the real ones before launch.

export const FAQ: { group: string; items: { q: string; a: string }[] }[] = [
  {
    group: "Orders",
    items: [
      { q: "How do I place an order?", a: "Choose a size, add pieces to your bag, enter your delivery details and tap Order on WhatsApp. Your order opens in WhatsApp already written. Press Send, and we confirm it with you on the same chat." },
      { q: "Can I change or cancel my order?", a: "Yes, within one hour of ordering. Message us on WhatsApp with your order number." },
      { q: "Which payment methods do you take?", a: "We agree the payment method with you on WhatsApp when we confirm your order." },
    ],
  },
  {
    group: "Shipping",
    items: [
      { q: "How long does delivery take?", a: "Standard delivery takes 3–5 working days. Express takes 1–2 working days." },
      { q: "Do you ship internationally?", a: "For now we deliver within Pakistan." },
      { q: "How much is shipping?", a: `Free on orders over ${formatPrice(BRAND.store.freeShippingOver)}. Otherwise standard shipping is ${formatPrice(BRAND.store.shippingFee)}.` },
    ],
  },
  {
    group: "Returns",
    items: [
      { q: "What is your returns policy?", a: "You can return unworn pieces with tags on within 30 days. Returns are free." },
      { q: "When will I get my refund?", a: "Within 5–7 working days of your return reaching us, to your original payment method." },
    ],
  },
  {
    group: "Products & sizing",
    items: [
      { q: "How do your sizes run?", a: "True to size. Coats are cut to fit over a knit; between sizes, size up for layering. See the size guide for measurements." },
      { q: "How do I care for my piece?", a: "Wool: brush after wearing and dry clean rarely. Hoodies: cold wash, inside out, dry flat." },
    ],
  },
];

// Sample measurements in cm: replace with the soomoo pattern sheets before launch.
export const SIZE_TABLES: { id: string; title: string; rows: string[][]; note?: string }[] = [
  { id: "coats", title: "Coats", rows: [["XS", "92", "78", "98"], ["S", "98", "84", "100"], ["M", "104", "90", "102"], ["L", "110", "96", "104"], ["XL", "116", "102", "106"]] },
  { id: "jackets", title: "Jackets", rows: [["XS", "96", "86", "64"], ["S", "102", "92", "66"], ["M", "108", "98", "68"], ["L", "114", "104", "70"], ["XL", "120", "110", "72"]] },
  { id: "hoodies", title: "Hoodies", rows: [["XS", "104", "100", "66"], ["S", "110", "106", "68"], ["M", "116", "112", "70"], ["L", "122", "118", "72"], ["XL", "128", "124", "74"]], note: "Hoodies have a boxy fit. For a closer fit, size down." },
];
