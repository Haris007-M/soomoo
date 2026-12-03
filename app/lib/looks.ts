// "Try the Look" lineup. Each model is a cut-out PNG (no backdrop), full length head to foot,
// in public/images/looks. Photos are Unsplash placeholders until the soomoo shoot.
// Each look links to the one outerwear piece it shows (hoodie, jacket or coat).

export type Look = {
  name: string;
  image: string;
  w: number; // intrinsic size of the cut-out
  h: number;
  product: string; // catalogue slug
  thumb: string; // background-position of the sidebar crop (the piece as worn)
};

export const LOOKS: Look[] = [
  { name: "The Field Look", image: "/images/looks/look1.webp", w: 359, h: 920, product: "field-bomber", thumb: "50% 24%" },
  { name: "The Everyday Look", image: "/images/looks/look2.webp", w: 318, h: 1000, product: "everyday-hoodie-grey", thumb: "50% 24%" },
  { name: "The Camel Look", image: "/images/looks/look3.webp", w: 349, h: 1000, product: "belted-wool-coat", thumb: "85% 34%" },
  { name: "The Weekend Look", image: "/images/looks/look4.webp", w: 361, h: 1000, product: "leather-moto", thumb: "50% 24%" },
  { name: "The Long Line Look", image: "/images/looks/look5.webp", w: 329, h: 1000, product: "long-line-coat", thumb: "50% 30%" },
  { name: "The Easy Look", image: "/images/looks/look6.webp", w: 201, h: 693, product: "soft-hoodie-lilac", thumb: "50% 24%" },
  { name: "The Studio Look", image: "/images/looks/look7.webp", w: 429, h: 1000, product: "camel-wool-overcoat", thumb: "50% 24%" },
  { name: "The City Look", image: "/images/looks/look8.webp", w: 316, h: 1000, product: "city-trench", thumb: "50% 26%" },
];
