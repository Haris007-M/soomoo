import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Banner } from "../components/Sections";
import { getProducts } from "../lib/catalog";
import { KEYWORDS } from "../lib/site";
import { pageMeta } from "../lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Lookbook",
  description: "The soomoo lookbook: coats, jackets and hoodies styled for the season.",
  path: "/lookbook",
  keywords: KEYWORDS.lookbook,
});

export default async function LookbookPage() {
  const products = (await getProducts()).filter((p) => p.images.length > 0);
  // Every product photo once: all second shots, then all first shots, so the same piece never sits side by side.
  const SHOTS = [
    ...products.filter((p) => p.images[1]).map((p) => ({ p, src: p.images[1] })),
    ...products.slice().reverse().map((p) => ({ p, src: p.images[0] })),
  ];
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 pt-[110px] md:px-8">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
        <h1 className="font-serif text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.88] tracking-[-0.02em]">
          Lookbook
          <br />
          <em>Winter ’26</em>
        </h1>
        <p className="max-w-[18em] text-muted">Tap any look to shop it.</p>
      </div>
      <Banner href="/shop/jackets" src="/images/scenes/banner-lookbook.webp" position="76% 10%" alt="Man in a black leather jacket on a snowy forest road" line1="Worn in" line2="the cold." cta="Shop the edit" />
      <div className="mt-3 columns-1 gap-3 sm:columns-2 lg:columns-3">
        {SHOTS.map(({ p, src }, i) => (
          <Link key={`${p.slug}-${i}`} href={`/product/${p.slug}`} className="reveal group mb-3 block break-inside-avoid">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-sand">
              <Image
                src={src}
                alt={p.name}
                width={900}
                height={1200}
                preload={i < 2}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition-transform duration-[800ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.035]"
              />
              <span className="glass absolute bottom-4 left-4 z-10 inline-flex h-11 items-center rounded-full px-[18px] text-[0.92rem] font-medium">{p.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
