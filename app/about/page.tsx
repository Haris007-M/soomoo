import type { Metadata } from "next";
import Image from "next/image";
import { Banner } from "../components/Sections";
import { HERO_IMAGES, getProduct, type Product } from "../lib/products";
import { KEYWORDS } from "../lib/site";
import { pageMeta } from "../lib/seo";
// abo;ut pages here
export const metadata: Metadata = pageMeta({
  title: "About",
  description: "About soomoo: a small outerwear label making coats, jackets and hoodies in fewer, better pieces.",
  path: "/about",
  keywords: KEYWORDS.about,
});

const img = (slug: string, i: number) => (getProduct(slug) as Product).images[i];

// Placeholder story copy: replace with the real soomoo story.
const VALUES = [
  { title: "Better fabric", text: "Wool blends, heavy fleece, recycled fills.", src: img("heavy-hoodie-rust", 0) },
  { title: "Quiet design", text: "No logos shouting. Just good lines.", src: img("city-trench", 1) },
  { title: "Made to last", text: "Pieces you keep, not replace.", src: img("cloud-puffer-ivory", 1) },
];

export default function AboutPage() {
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 pt-[110px] md:px-8">
      <h1 className="mb-7 font-serif text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.88] tracking-[-0.02em]">
        Fewer pieces.
        <br />
        <em>Better ones.</em>
      </h1>
      <div className="grid gap-3 md:grid-cols-2">
        {[
          { src: img("camel-wool-overcoat", 1), alt: "soomoo camel wool overcoat" },
          { src: img("belted-wool-coat", 0), alt: "soomoo belted wool coat" },
        ].map((x, i) => (
          <div key={x.src} className="relative min-h-[360px] overflow-hidden rounded-[1.75rem] bg-sand md:min-h-[520px]">
            <Image src={x.src} alt={x.alt} fill preload={i === 0} sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        ))}
      </div>

      <section className="pt-[clamp(48px,6vw,96px)]" aria-label="Our story">
        <p className="reveal max-w-[20em] font-serif text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.12]">
          soomoo makes coats, jackets and hoodies we wear ourselves first — cut clean, made to last more than one winter.
        </p>
      </section>

      <section className="pt-[clamp(48px,6vw,96px)]" aria-label="What we care about">
        <div className="grid gap-3 md:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title} className="reveal">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-sand">
                <Image src={v.src} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <b className="mt-3 block font-medium">{v.title}</b>
              <span className="text-sm text-muted">{v.text}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-[clamp(48px,6vw,96px)]" aria-label="Shop">
        <Banner href="/shop" src={HERO_IMAGES.snow} alt="Model in a white winter coat in a snowy forest" line1="See the" line2="collection." cta="Shop now" />
      </section>
    </div>
  );
}
