// soomoo blog: sample articles written for search (buying guides and care).
import { getProduct } from "./products";

// Each section is [heading, ...paragraphs]. "shop" lists the catalogue slugs shown under the post.

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date
  read: number; // minutes
  tag: string;
  cover: [productSlug: string, imageIndex: number]; // the cover photo is one of that product's photos
  body: [string, ...string[]][];
  shop: string[];
};

export const POSTS: Post[] = [
  {
    slug: "how-to-choose-a-winter-coat",
    title: "How to choose a winter coat that lasts",
    description: "Fabric, fit and length: what to look for in a winter coat you'll still wear in five years.",
    date: "2026-11-18",
    read: 4,
    tag: "Guides",
    cover: ["camel-wool-overcoat", 1],
    body: [
      [
        "Start with the fabric",
        "A good winter coat is mostly about what it's made of. A wool blend with a high wool content keeps you warm, breathes, and holds its shape. Check the label: the higher the wool, the warmer and longer-lasting the coat tends to be.",
        "A full lining helps too. It makes the coat easier to slip on over knitwear and protects the wool from wear on the inside.",
      ],
      [
        "Get the shoulders right",
        "Shoulders are the one thing a tailor can't easily fix. The seam should sit at the edge of your shoulder, or a little past it for a relaxed cut. Try the coat on over the thickest jumper you'll wear with it.",
      ],
      [
        "Pick a length for your day",
        "Mid-thigh is the easiest length for daily life and commuting. Knee length and below looks sharper and keeps more of you warm, but it asks a little more of your outfit.",
      ],
      [
        "Choose a colour you'll reach for",
        "Camel, charcoal, black and oat go with almost everything. If this is your only coat, start there and add colour with a hoodie or scarf instead.",
      ],
    ],
    shop: ["camel-wool-overcoat", "camel-wool-shacket", "sherpa-denim-jacket"],
  },
  {
    slug: "wool-coat-or-puffer",
    title: "Wool coat or puffer: which one do you need?",
    description: "Both keep you warm, in different ways. Here's how to choose between a wool coat and a puffer jacket.",
    date: "2026-11-04",
    read: 3,
    tag: "Guides",
    cover: ["navy-light-puffer", 0],
    body: [
      [
        "How each keeps you warm",
        "A puffer traps warm air in its fill, so it's very warm for its weight. A wool coat insulates through the thickness of the cloth and blocks wind with its weave.",
      ],
      [
        "When a puffer wins",
        "Very cold days, long walks, wet weather and travel. Puffers are light, often water-resistant, and many pack down small.",
      ],
      [
        "When a wool coat wins",
        "Workdays, evenings and cold, dry weather. A wool coat looks sharper over tailoring and lasts for many winters with simple care.",
      ],
      [
        "The short answer",
        "If you can only have one, pick the one that suits your weather. If you can have two, a wool coat and a puffer cover almost every winter day.",
      ],
    ],
    shop: ["cloud-puffer-black", "navy-light-puffer", "ivory-overcoat"],
  },
  {
    slug: "heavyweight-hoodie-guide",
    title: "The heavyweight hoodie, explained",
    description: "What GSM means, why heavier fleece feels better, and how a good hoodie should fit.",
    date: "2026-10-21",
    read: 3,
    tag: "Guides",
    cover: ["heavy-hoodie-rust", 0],
    body: [
      [
        "What GSM means",
        "GSM is grams per square metre: the weight of the fabric. Most hoodies sit around 280–350 GSM. A heavyweight hoodie is usually 400 GSM or more, like our 480 GSM Heavy Hoodie.",
      ],
      [
        "Why weight matters",
        "Heavier fleece is warmer, drapes better and keeps its shape after washing. It also feels more solid on, so the hoodie looks cleaner under a coat.",
      ],
      [
        "How it should fit",
        "A boxy fit should be wider through the body with shoulders that drop slightly. Sleeves should end at the wrist with the cuff gathered, not bunched.",
      ],
    ],
    shop: ["heavy-hoodie-rust", "everyday-hoodie-grey", "black-zip-hoodie"],
  },
  {
    slug: "how-to-care-for-a-wool-coat",
    title: "How to care for a wool coat",
    description: "Simple habits that keep a wool coat looking new: brushing, airing, storage and when to dry clean.",
    date: "2026-10-07",
    read: 3,
    tag: "Care",
    cover: ["camel-wool-shacket", 1],
    body: [
      [
        "Brush it after wearing",
        "A soft clothes brush lifts dust and stops it settling into the fibres. Brush downward, with the grain of the fabric.",
      ],
      [
        "Let it rest",
        "Hang it on a wide wooden hanger and give it a day between wears. Wool recovers its shape and freshens up on its own.",
      ],
      [
        "Dry clean rarely",
        "Once a season is usually enough. Too much cleaning strips the natural oils that keep wool soft and water-resistant. Spot-clean small marks with cold water.",
      ],
      [
        "Store it well",
        "At the end of winter, clean it, then store it in a breathable cotton bag with cedar to keep moths away. Avoid plastic covers.",
      ],
    ],
    shop: ["camel-wool-shacket", "camel-wool-overcoat", "leather-flight-jacket"],
  },
];

export const postImage = (p: Post) => getProduct(p.cover[0])!.images[p.cover[1]];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
