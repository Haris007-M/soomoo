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
  { name: "The Espresso Look", image: "/images/looks/jacket01.webp", w: 361, h: 1128, product: "espresso-stand-collar-bomber", thumb: "50% 24%" },
  { name: "The Ribbed Look", image: "/images/looks/jacket02.webp", w: 355, h: 1128, product: "khaki-ribbed-bomber", thumb: "50% 24%" },
  { name: "The Leather Look", image: "/images/looks/jacket03.webp", w: 358, h: 1128, product: "black-leather-jacket", thumb: "50% 24%" },
  { name: "The Sherpa Look", image: "/images/looks/jacket04.webp", w: 358, h: 1128, product: "olive-sherpa-collar-jacket", thumb: "50% 24%" },
  { name: "The Heather Look", image: "/images/looks/jacket05.webp", w: 354, h: 1128, product: "grey-heathered-bomber", thumb: "50% 24%" },
  { name: "The Plaid Look", image: "/images/looks/jacket06.webp", w: 355, h: 1128, product: "grey-plaid-jacket", thumb: "50% 24%" },
  { name: "The Fur Collar Look", image: "/images/looks/jacket07.webp", w: 358, h: 1128, product: "navy-grey-fur-collar-jacket", thumb: "50% 24%" },
  { name: "The Suede Look", image: "/images/looks/jacket08.webp", w: 355, h: 1128, product: "taupe-suede-finish-jacket", thumb: "50% 24%" },
];
