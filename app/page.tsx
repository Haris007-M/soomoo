import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "./components/ProductCard";
import LookRing from "./components/LookRing";
import Turnaround from "./components/Turnaround";
import Rail from "./components/Rail";
import Newsletter from "./components/Newsletter";
import { Banner, PhotoTile, SectionHead } from "./components/Sections";
import { HEROES } from "./components/heroes/Heroes";
import AdBanner from "./components/AdBanner";
import { bySlug, getProducts } from "./lib/catalog";
import { CATEGORIES, getProduct, type Product } from "./lib/products";
import { KEYWORDS, SITE_DESCRIPTION, SITE_NAME } from "./lib/site";
import { BRAND } from "./lib/brand";
import { formatPrice } from "./lib/money";

export const metadata: Metadata = {
  description: SITE_DESCRIPTION,
  keywords: KEYWORDS.home,
  alternates: { canonical: "/" },
  openGraph: { title: "soomoo — Coats, Jackets & Hoodies", description: SITE_DESCRIPTION, url: "/", siteName: SITE_NAME, type: "website" },
};

// Which hero the home page uses (1–6). Compare them all at /heroes.
const HOME_HERO = 6;

// Curated lists use slugs. The live catalogue decides what is actually shown.
const BEST = ["black-leather-jacket", "camel-sherpa-collar-jacket", "sage-hooded-puffer", "taupe-suede-finish-jacket", "navy-grey-fur-collar-jacket", "grey-plaid-jacket", "espresso-stand-collar-bomber"];

// "Worn by you" photos: our model on location, in public/images/scenes.
const SOCIAL = [
  { src: "/images/scenes/social-cafe.webp", alt: "Man in a taupe suede finish jacket outside a cafe" },
  { src: "/images/scenes/social-mountain.webp", alt: "Man in a sage hooded puffer on a snowy mountain trail" },
  { src: "/images/scenes/social-park.webp", alt: "Man in an olive sherpa collar jacket in an autumn park" },
  { src: "/images/scenes/social-night.webp", alt: "Man in a black leather jacket in the city at night" },
  { src: "/images/scenes/social-station.webp", alt: "Man in a grey plaid jacket on a train platform" },
  { src: "/images/scenes/social-lake.webp", alt: "Man in a navy fur collar jacket on a lake pier" },
];

const SERVICES = [
  { title: "Free shipping", note: `Orders over ${formatPrice(BRAND.store.freeShippingOver)}`, icon: <path d="M3 8h13v11H3zM16 12h5l4 4v3h-9z M10 20.5a2 2 0 1 1-4 0a2 2 0 1 1 4 0 M22 20.5a2 2 0 1 1-4 0a2 2 0 1 1 4 0" /> },
  { title: `${BRAND.store.returnDays}-day returns`, note: "Free and easy", icon: <path d="M6 11a9 9 0 1 1 1 9 M6 5v6h6" /> },
  { title: "Order on WhatsApp", note: "Confirmed by chat", icon: <path d="M8 12h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3z M9 12V9a5 5 0 0 1 10 0v3" /> },
  { title: "Made to last", note: "Better fabric, fewer pieces", icon: <path d="M14 3l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" /> },
];

const sec = "mx-auto w-full max-w-[1400px] px-4 pt-[clamp(48px,6vw,96px)] md:px-8";

export default async function Home() {
  const Hero = HEROES.find((h) => h.id === HOME_HERO)!.Component;
  const products = await getProducts();
  const newIn = products.filter((p) => p.isNew).slice(0, 4);
  // Pieces for photos and curated rows. If a slug was removed or hidden in the admin, the starter photo is used for pictures only.
  const pick = (slug: string) => (bySlug(products, slug) ?? getProduct(slug)) as Product;
  const img = (slug: string, i: number) => {
    const p = pick(slug);
    return p.images[i] ?? p.images[0];
  };
  const best = BEST.map((s) => bySlug(products, s)).filter((p): p is Product => !!p);
  const STYLES = [
    { label: "Puffer", href: "/shop/jackets", src: img("sage-hooded-puffer", 0) },
    { label: "Bomber", href: "/shop/jackets", src: img("khaki-ribbed-bomber", 0) },
    { label: "Suede", href: "/shop/jackets", src: img("taupe-suede-finish-jacket", 0) },
    { label: "Leather Jacket", href: "/shop/jackets", src: img("black-leather-jacket", 0) },
    { label: "Sherpa", href: "/shop/jackets", src: img("camel-sherpa-collar-jacket", 0) },
    { label: "Fur Collar", href: "/shop/jackets", src: img("navy-grey-fur-collar-jacket", 0) },
  ];

  return (
    <>
      <Hero preload />

      {/* Best sellers */}
      <section className={sec} aria-label="Best sellers">
        <Rail title="Best sellers">
          {best.map((p) => (
            <ProductCard key={p.slug} product={p} sizes="(min-width: 1024px) 25vw, 45vw" />
          ))}
        </Rail>
      </section>

      {/* Try the look */}
      <section id="try-the-look" className="mx-auto w-full max-w-[1400px] scroll-mt-24 px-4 pt-24 md:px-8">
        <div className="mb-7 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-serif text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[-0.02em]">Try the Look.</h2>
          <p className="max-w-[22em] text-muted">Use the arrows to turn the lineup. The look at the front is yours to shop.</p>
        </div>
        <LookRing products={products} />
      </section>

      {/* One jacket, every side */}
      <Turnaround product={pick("camel-sherpa-collar-jacket")} />

      {/* Shop by category */}
      <section className={sec} aria-label="Shop by category">
        <SectionHead title="Shop by category" href="/shop" link="Shop all" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <Link key={c.slug} href={`/shop/${c.slug}`} className={`reveal ${i === 0 ? "col-span-2 md:col-span-1" : ""}`}>
              <PhotoTile src={c.image} alt={c.name} sizes="(min-width: 768px) 33vw, 50vw" className={i === 0 ? "aspect-[16/11] md:aspect-[4/5]" : "aspect-[4/5]"}>
                <span className="glass absolute bottom-4 left-4 z-10 inline-flex h-11 items-center rounded-full px-[18px] text-[0.92rem] font-medium">{c.name} →</span>
              </PhotoTile>
            </Link>
          ))}
        </div>
      </section>

      {/* Shop by style */}
      <section className={sec} aria-label="Shop by style">
        <SectionHead title="Shop by style" href="/shop" link="Shop all" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 min-[521px]:grid-cols-3 min-[981px]:grid-cols-6">
          {STYLES.map((t) => (
            <Link key={t.label} href={t.href} className="reveal group block text-center">
              <PhotoTile src={t.src} alt={t.label} sizes="(min-width: 981px) 16vw, (min-width: 521px) 33vw, 50vw" className="aspect-[3/4] rounded-[22px]" />
              <span className="mt-3 block text-[0.92rem] font-medium">{t.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Promo banner managed in the admin (shows only when one is live) */}
      <AdBanner placement="home_banner" className="pt-[clamp(48px,6vw,96px)]" />

      {/* New in */}
      <section className={sec} aria-label="New arrivals">
        <SectionHead title="New in" href="/shop" link="View all" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-7 lg:grid-cols-4">
          {newIn.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Campaign banner */}
      <section className={sec} aria-label="Winter campaign">
        <Banner href="/shop/jackets" clip="/video/winter-walk" alt="Model walking through snow in soomoo winter jackets" line1="Winter," line2="simplified." cta="Shop jackets" />
      </section>

      {/* Menswear */}
      <section className={sec} aria-label="Menswear">
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          {[
            { label: "Bombers", href: "/shop/jackets", src: "/images/scenes/campaign-bombers.webp" },
            { label: "Jackets", href: "/shop/jackets", src: "/images/scenes/campaign-jackets.webp" },
          ].map((d) => (
            <Link key={d.label} href={d.href} className="reveal">
              <PhotoTile src={d.src} alt={`${d.label}: shop the edit`} sizes="50vw" className="aspect-[4/5]">
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.35),transparent_45%)]" />
                <span className="absolute bottom-2.5 left-3.5 z-10 font-serif text-[clamp(3rem,6vw,5.4rem)] leading-none text-white [text-shadow:0_2px_30px_rgba(0,0,0,.25)] sm:bottom-[18px] sm:left-6">
                  {d.label}
                </span>
              </PhotoTile>
            </Link>
          ))}
        </div>
      </section>

      {/* Why soomoo */}
      <section className={sec} aria-label="Why soomoo">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <div key={s.title} className="reveal flex items-center gap-3.5 rounded-3xl border border-line bg-white/55 p-5">
              <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-7 w-7 flex-none" aria-hidden="true">
                {s.icon}
              </svg>
              <p>
                <b className="block text-[0.95rem] font-medium leading-tight">{s.title}</b>
                <span className="text-sm text-muted">{s.note}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Worn by you */}
      <section className={sec} aria-label="soomoo on Instagram">
        <SectionHead title="Worn by you" href="/lookbook" link="Lookbook" />
        <div className="grid grid-cols-3 gap-2.5 md:grid-flow-col md:grid-cols-6 md:grid-rows-2">
          {SOCIAL.map(({ src, alt }, i) => {
            const big = i === 0 || i === SOCIAL.length - 1;
            return (
              <Link key={src} href="/lookbook" className={`reveal ${big ? "md:col-span-2 md:row-span-2" : ""}`}>
                <PhotoTile src={src} alt={alt} sizes={big ? "(min-width: 768px) 33vw, 33vw" : "(min-width: 768px) 17vw, 33vw"} className={`aspect-square rounded-[1.25rem] ${big ? "md:aspect-auto md:h-full" : ""}`} />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Newsletter */}
      <section className={sec} aria-label="Newsletter">
        <Newsletter image="/images/scenes/signup-lounge.webp" alt="Man in a beige sherpa collar jacket" />
      </section>
    </>
  );
}
