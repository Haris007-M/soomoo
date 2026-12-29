import Image from "next/image";
import Link from "next/link";
import { BRAND } from "../../lib/brand";
import { bySlug, getProducts } from "../../lib/catalog";
import { LOOKS } from "../../lib/looks";
import { formatPrice } from "../../lib/products";

const LOOK = LOOKS.find((l) => l.product === "black-leather-jacket") ?? LOOKS[0];

/* 6 — Depth: a giant word rises behind the cut-out model, the camera pulls back, layers follow the mouse and scroll. */
export default async function HeroDepth({ preload, shadow }: { preload?: boolean; shadow: React.ReactNode }) {
  const product = bySlug(await getProducts(), LOOK.product);
  return (
    <section data-scene className="hero-depth relative h-svh max-h-[1080px] min-h-[620px] overflow-hidden">
      <div className="layer absolute inset-0" style={{ "--depth": "-14px" } as React.CSSProperties} aria-hidden="true">
        <div className="hero-sun absolute" />
        {shadow}
      </div>

      <h1 className="absolute inset-x-0 top-[13%] text-center font-serif md:top-[12%]">
        <span className="hero-fade ml-[6vw] block text-left text-[clamp(1.6rem,3vw,3rem)] italic leading-none md:ml-[max(15vw,calc(50vw-46rem))]">Modern</span>
        <span className="layer block" style={{ "--depth": "-34px" } as React.CSSProperties}>
          <span className="hero-word-scroll block">
            <span className="hero-word block text-[min(24vw,25rem)] leading-[0.86] tracking-[-0.03em]">Essentials</span>
          </span>
        </span>
      </h1>

      <div className="layer pointer-events-none absolute inset-x-0 top-[25%] h-[88%] md:top-[15%] md:h-[112%]" style={{ "--depth": "26px" } as React.CSSProperties}>
        <Image
          src={LOOK.image}
          alt="Model in a black leather jacket"
          width={LOOK.w}
          height={LOOK.h}
          preload={preload}
          sizes="(min-width: 768px) 400px, 260px"
          className="hero-model mx-auto h-full w-auto max-w-none"
        />
      </div>
      <div className="pointer-events-none absolute inset-x-0 -bottom-1 h-[26%] bg-[linear-gradient(0deg,var(--bone)_10%,transparent)]" />

      <div className="absolute inset-x-0 bottom-24 mx-auto flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-4 px-4 md:bottom-12 md:px-8">
        <div className="hero-fade [animation-delay:.9s]">
          <p className="hidden text-sm text-muted md:block">{BRAND.season}</p>
          <p className="mt-3 hidden max-w-[13em] font-serif text-[1.6rem] italic leading-snug md:block">{BRAND.tagline}</p>
          <div className="flex gap-3 md:mt-6">
            <Link href="/shop" className="flex h-12 items-center gap-3 rounded-full bg-ink px-6 text-white">
              Shop Collection <span aria-hidden="true">→</span>
            </Link>
            <Link href="/#try-the-look" className="glass flex h-12 items-center rounded-full px-6">
              Try the look
            </Link>
          </div>
        </div>
        {product && (
          <Link href={`/product/${product.slug}`} className="hero-fade glass hidden rounded-2xl px-4 py-3 [animation-delay:1.05s] md:mr-20 md:block">
            <span className="block text-xs text-ink/70">Best seller</span>
            <span className="block text-sm font-medium">
              {product.name} — {formatPrice(product.price)}
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
