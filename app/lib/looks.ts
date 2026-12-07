// "Try the Look" lineup. Each model is a cut-out (no backdrop) in public/images/looks.
// Photos are placeholders until the soomoo shoot.
// Each look links to the one outerwear piece it shows (hoodie, jacket or coat).

export type Look = {
  name: string;
  image: string;
  w: number; // intrinsic size of the cut-out
  h: number;
  product: string; // catalogue slug
  thumb: string; // background-position of the sidebar crop (the piece as worn)
  scale?: number; // height factor for cut-outs that stop above the feet (default 1)
};

export const LOOKS: Look[] = [
  { name: "The Field Look", image: "/images/looks/look1.webp", w: 359, h: 920, product: "field-bomber", thumb: "50% 24%" },
  { name: "The Everyday Look", image: "/images/looks/look2.webp", w: 318, h: 1000, product: "everyday-hoodie-grey", thumb: "50% 24%" },
  { name: "The Hoodie Look", image: "/images/looks/look9.webp", w: 292, h: 699, product: "heavy-hoodie-rust", thumb: "50% 24%" },
  { name: "The Weekend Look", image: "/images/looks/look4.webp", w: 361, h: 1000, product: "leather-moto", thumb: "50% 24%" },
  { name: "The Varsity Look", image: "/images/looks/look10.webp", w: 237, h: 688, product: "leather-moto", thumb: "50% 24%" },
  { name: "The Studio Look", image: "/images/looks/look7.webp", w: 429, h: 1000, product: "camel-wool-overcoat", thumb: "50% 24%" },
  { name: "The Camel Coat Look", image: "/images/looks/look11.webp", w: 409, h: 949, product: "camel-wool-overcoat", thumb: "50% 24%", scale: 0.84 },
  { name: "The Shacket Look", image: "/images/looks/look12.webp", w: 423, h: 945, product: "camel-wool-shacket", thumb: "50% 24%", scale: 0.84 },
];
