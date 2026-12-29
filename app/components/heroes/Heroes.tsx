import Image from "next/image";
import Link from "next/link";
import LookLineup from "../LookLineup";
import HeroDepth from "./HeroDepth";
import { BRAND } from "../../lib/brand";
import { bySlug, getProducts } from "../../lib/catalog";
import { HERO_IMAGES, formatPrice, getProduct, type Product } from "../../lib/products";

// Five hero options to choose from. Preview them all at /heroes.

type HeroProps = { preload?: boolean };

const Arrow = () => <span aria-hidden="true">→</span>;

function PrimaryCta({ href = "/shop", children }: { href?: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="flex h-12 items-center gap-3 rounded-full bg-ink px-6 text-white"
    >
      {children} <Arrow />
    </Link>
  );
}

/* 1 — Editorial portrait (MORÉ style): serif headline on a warm card, portrait melting into it, leaf shadow. */
export async function HeroEditorial({ preload }: HeroProps) {
  const featured = (bySlug(await getProducts(), "black-leather-jacket") ?? getProduct("black-leather-jacket")) as Product;
  return (
    <section className="mx-auto w-full max-w-[1400px] px-4 pt-24 md:px-8 md:pt-28">
      <div className="relative grid overflow-hidden rounded-[2rem] bg-[linear-gradient(105deg,#ede8e0_0%,#e7e1d8_60%,#e2dbd1_100%)] md:min-h-[min(calc(100svh-8rem),760px)] md:grid-cols-[0.95fr_1.05fr]">
        <LeafShadow />
        <div className="relative z-10 flex flex-col justify-center px-6 pb-2 pt-10 md:px-[clamp(24px,5vw,72px)] md:py-14">
          <p className="mb-6 text-sm text-muted">{BRAND.season}</p>
          <h1 className="font-serif text-[clamp(3.6rem,7.4vw,7.6rem)] leading-[0.9] tracking-[-0.02em]">
            Modern
            <br />
            Essentials
          </h1>
          <p className="mt-6 max-w-[15em] font-serif text-[clamp(1.25rem,1.8vw,1.6rem)] italic leading-snug">
            {BRAND.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryCta>Shop Collection</PrimaryCta>
            <Link href="/#try-the-look" className="flex h-12 items-center rounded-full border border-ink/15 px-6 hover:border-ink">
              Try the look
            </Link>
          </div>
        </div>
        <div className="relative h-[420px] md:h-auto">
          {/* White studio background blends into the card (multiply) and fades in from the text side */}
          <Image
            src={featured.images[0]}
            alt="soomoo model in a black leather jacket, hand in pocket"
            fill
            preload={preload}
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover object-[50%_8%] mix-blend-multiply [mask-image:linear-gradient(180deg,transparent_0,#000_22%)] md:object-[50%_8%] md:[mask-image:linear-gradient(90deg,transparent_0,#000_22%)]"
          />
          <Link href={`/product/${featured.slug}`} className="glass absolute bottom-5 right-5 z-10 rounded-2xl px-4 py-3">
            <span className="block text-xs text-ink/70">Best seller</span>
            <span className="block text-sm font-medium">
              {featured.name} — {formatPrice(featured.price)}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function LeafShadow() {
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className="pointer-events-none absolute -right-10 -top-8 z-[5] w-[80%] opacity-[0.16] md:w-[min(520px,60%)]"
    >
      <defs>
        <filter id="leaf-soft">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <g filter="url(#leaf-soft)" fill="#2b2a26">
        <path d="M380 10 C300 60 250 140 210 260 C260 170 320 110 400 70Z" />
        <path d="M300 0 C280 70 230 120 150 150 C230 140 290 100 330 20Z" />
        <path d="M400 150 C330 170 280 220 250 300 C300 240 350 210 400 200Z" />
        <path d="M250 40 C200 70 170 110 120 120 C180 130 230 100 270 60Z" />
        <path d="M360 230 C320 260 300 310 300 380 C320 320 350 290 390 270Z" />
        <path d="M200 0 L205 0 C230 120 260 220 330 330 L325 333 C255 222 226 122 200 0Z" />
      </g>
    </svg>
  );
}

/* 2 — Typography hero: giant wordmark with the photo cutting through it. */
export function HeroTypography({ preload }: HeroProps) {
  const word = "soomoo";
  return (
    <section className="relative mx-auto flex min-h-svh w-full max-w-[1400px] flex-col overflow-hidden px-4 pb-8 pt-28 md:px-8">
      <div className="relative flex flex-1 items-center justify-center">
        <p aria-hidden="true" className="select-none font-serif text-[clamp(6rem,27vw,26rem)] leading-none tracking-[-0.04em]">
          {word}
        </p>
        <div className="absolute left-1/2 top-1/2 aspect-[3/4] h-[min(78%,620px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-t-full rounded-b-[2rem] bg-sand">
          <Image src={HERO_IMAGES.him} alt="Model in a camel wool overcoat" fill preload={preload} sizes="(min-width: 768px) 30vw, 60vw" className="object-cover" />
        </div>
        {/* Outline copy of the word over the photo so the letters read through it */}
        <p
          aria-hidden="true"
          className="pointer-events-none absolute select-none font-serif text-[clamp(6rem,27vw,26rem)] leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.85)]"
        >
          {word}
        </p>
      </div>
      <div className="mt-6 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <h1 className="max-w-md text-lg leading-snug md:text-xl">
          Outerwear for a modern lifestyle. <span className="text-muted">Coats, jackets and hoodies made simple.</span>
        </h1>
        <PrimaryCta>Explore collection</PrimaryCta>
      </div>
    </section>
  );
}

/* 3 — Full-bleed: one big photo, text on top. Shows the glass navbar best. */
export async function HeroFullBleed({ preload }: HeroProps) {
  const products = await getProducts();
  const feat = products[1] ?? products[0];
  return (
    <section className="relative h-svh min-h-[640px] w-full overflow-hidden bg-ink">
      <Image src={HERO_IMAGES.snow} alt="Man in an ivory overcoat" fill preload={preload} sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 mx-auto flex w-full max-w-[1400px] flex-col justify-between gap-8 px-4 pb-10 md:flex-row md:items-end md:px-8 md:pb-14">
        <div className="text-white">
          <p className="mb-4 text-sm text-white/75">Winter ’26</p>
          <h1 className="font-serif text-[clamp(3.6rem,9vw,8.5rem)] leading-[0.88] tracking-[-0.02em]">
            Winter,
            <br />
            <em>simplified.</em>
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="flex h-12 items-center gap-3 rounded-full bg-white px-6 text-ink">
              Shop now <Arrow />
            </Link>
            <Link href="/lookbook" className="flex h-12 items-center rounded-full border border-white/40 bg-white/10 px-6 text-white backdrop-blur-md">
              View lookbook
            </Link>
          </div>
        </div>
        <Link href="/shop/coats" className="glass hidden w-64 items-center gap-3 rounded-3xl p-2 pr-4 md:flex">
          <span className="relative h-16 w-14 overflow-hidden rounded-2xl">
            {feat?.images[0] && <Image src={feat.images[0]} alt="" fill sizes="56px" className="object-cover object-top" />}
          </span>
          <span>
            <span className="block text-xs text-ink/70">New in coats</span>
            <span className="block text-sm font-medium">{feat?.name}</span>
          </span>
        </Link>
      </div>
    </section>
  );
}

/* 4 — Duo: the two soomoo models side by side with the message in the middle. */
export function HeroDuo({ preload }: HeroProps) {
  return (
    <section className="mx-auto w-full max-w-[1400px] px-4 pt-24 md:px-8 md:pt-28">
      <div className="grid gap-3 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-[1fr_minmax(300px,0.8fr)_1fr]">
        <div className="order-2 grid grid-cols-2 gap-3 lg:contents">
          <Link href="/shop/coats" className="group relative min-h-[300px] overflow-hidden rounded-[2rem] bg-sand lg:order-1">
            <Image src={HERO_IMAGES.him} alt="Camel wool overcoat" fill preload={preload} sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <span className="glass absolute bottom-4 left-4 rounded-full px-4 py-2 text-sm font-medium">Coats →</span>
          </Link>
          <Link href="/shop/coats" className="group relative min-h-[300px] overflow-hidden rounded-[2rem] bg-sand lg:order-3">
            <Image src={HERO_IMAGES.him2} alt="Camel wool overcoat, second look" fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <span className="glass absolute bottom-4 left-4 rounded-full px-4 py-2 text-sm font-medium">Overcoats →</span>
          </Link>
        </div>
        <div className="order-1 flex flex-col items-center justify-center rounded-[2rem] px-4 py-10 text-center lg:order-2">
          <p className="mb-5 text-sm text-muted">Winter ’26 · menswear</p>
          <h1 className="font-serif text-[clamp(3.2rem,6vw,6rem)] leading-[0.9] tracking-[-0.02em]">
            Made for
            <br />
            <em>every cold day.</em>
          </h1>
          <p className="mt-6 max-w-xs text-muted">Coats, jackets and hoodies, cut clean for everyday cold.</p>
          <div className="mt-8">
            <PrimaryCta>Shop collection</PrimaryCta>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 5 — Lineup: "Try the look" row of models, the chosen one comes forward. */
export async function HeroLineup({ preload }: HeroProps) {
  const products = await getProducts();
  const picks = ["taupe-suede-finish-jacket", "camel-sherpa-collar-jacket", "black-leather-jacket", "sage-hooded-puffer", "grey-plaid-jacket"];
  const items = picks.flatMap((slug) => {
    const p = bySlug(products, slug);
    return p?.images[0] ? [{ slug, name: p.name, price: formatPrice(p.price), image: p.images[0] }] : [];
  });
  return (
    <section className="mx-auto w-full max-w-[1400px] px-4 pb-6 pt-28 md:px-8 md:pt-32">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h1 className="font-serif text-[clamp(3.2rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.02em]">
          Try the look.
        </h1>
        <p className="max-w-xs text-muted">Pick a look to bring it forward. Every piece is shoppable.</p>
      </div>
      <LookLineup items={items} start={Math.min(2, Math.max(items.length - 1, 0))} autoplay preload={preload} className="h-[58svh] min-h-[400px]" />
    </section>
  );
}

const HeroLayers = ({ preload }: HeroProps) => <HeroDepth preload={preload} shadow={<LeafShadow />} />;

export const HEROES = [
  { id: 1, name: "Editorial portrait", note: "Serif headline on a warm card, portrait melting into it. Magazine feel.", Component: HeroEditorial },
  { id: 2, name: "Typography", note: "Giant soomoo wordmark with the model cutting through it.", Component: HeroTypography },
  { id: 3, name: "Full-bleed photo", note: "One full-screen campaign photo. Glass navbar sits on top of it.", Component: HeroFullBleed },
  { id: 4, name: "Duo", note: "Your two models side by side, message in the middle.", Component: HeroDuo },
  { id: 5, name: "Try the look", note: "A row of models; the chosen look comes forward. Auto-plays.", Component: HeroLineup },
  { id: 6, name: "Depth", note: "Giant word behind a cut-out model. Layers follow the mouse and scroll.", Component: HeroLayers },
] as const;
