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
  { name: "The Fleece Look", image: "/images/looks/look01.webp", w: 282, h: 840, product: "utility-fleece-jacket", thumb: "50% 24%" },
  { name: "The Bomber Look", image: "/images/looks/look02.webp", w: 281, h: 848, product: "classic-bomber-jacket", thumb: "50% 24%" },
  { name: "The Puffer Look", image: "/images/looks/look03.webp", w: 281, h: 853, product: "puffer-jacket", thumb: "50% 24%" },
  { name: "The Denim Look", image: "/images/looks/look04.webp", w: 282, h: 851, product: "sherpa-lined-denim-jacket", thumb: "50% 24%" },
  { name: "The Stand Collar Look", image: "/images/looks/look05.webp", w: 285, h: 855, product: "stand-collar-bomber", thumb: "50% 24%" },
  { name: "The Flight Look", image: "/images/looks/look06.webp", w: 286, h: 859, product: "leather-flight-jacket", thumb: "50% 24%" },
  { name: "The Biker Look", image: "/images/looks/look07.webp", w: 275, h: 856, product: "leather-biker-racer-jacket", thumb: "50% 24%" },
  { name: "The Varsity Look", image: "/images/looks/look08.webp", w: 370, h: 1177, product: "varsity-jacket", thumb: "50% 24%" },
];
