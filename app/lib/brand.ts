// soomoo BRAND FILE: the one place for everything the site repeats.
// Change a value here and the pages follow: name, tagline, colours, logo, currency, shipping and returns
// promises, footer text. (Fonts live in ./fonts.ts because Next loads them at build time.)

export const BRAND = {
  // Identity
  name: "soomoo",
  tagline: "Timeless pieces for a modern wardrobe.",
  description: "Minimal outerwear by soomoo: coats, jackets and hoodies for men. Fewer pieces, made to last.",
  blurb: "Coats, jackets and hoodies. Fewer pieces, made to last.", // short line in the footer
  season: "Winter ’26 collection",

  // Colours: applied as CSS variables on <html> (see layout.tsx). Tailwind classes bg-bone, bg-sand, text-ink, text-muted read them.
  colors: {
    bone: "#f1eee9", // page background
    sand: "#e6e1d8", // image placeholders, soft panels
    ink: "#141414", // text, buttons, dark panels
    muted: "#6f6a63", // secondary text
  },

  // Store promises and money
  store: {
    currency: "$",
    whatsapp: "923479022747", // orders and chat arrive here: country code + number, digits only (+92 347 9022747)
    freeShippingOver: 150,
    returnDays: 30,
  },

  // Footer
  footer: {
    year: 2026,
    sampleNote: "Sample site — products and prices are placeholders",
  },
} as const;
