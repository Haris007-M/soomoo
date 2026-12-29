import type { Metadata } from "next";
import { pageMeta } from "../lib/seo";
import BagView from "../components/BagView";
import ProductCard from "../components/ProductCard";
import { SectionHead } from "../components/Sections";
import { bySlug, getProducts, getSocials } from "../lib/catalog";
import type { Product } from "../lib/products";
import AdBanner from "../components/AdBanner";

export const metadata: Metadata = pageMeta({
  title: "Bag",
  description: "Your soomoo bag: review pieces, sizes and totals before checkout.",
  path: "/bag",
  noindex: true,
});

const PAIR_SLUGS = ["black-leather-jacket", "olive-sherpa-collar-jacket", "sage-hooded-puffer", "grey-plaid-jacket"];

export default async function BagPage() {
  const [products, socials] = await Promise.all([getProducts(), getSocials()]);
  const PAIR = PAIR_SLUGS.map((s) => bySlug(products, s)).filter((p): p is Product => !!p);
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 pt-[110px] md:px-8">
      <AdBanner placement="bag_top" className="!px-0 pb-6" />
      <h1 className="mb-7 font-serif text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.88] tracking-[-0.02em]">Bag</h1>
      <BagView products={products} channelUrl={socials.whatsapp_channel || undefined} />
      <section className="pt-[clamp(48px,6vw,96px)]" aria-label="Pair it with">
        <SectionHead title="Pair it with" href="/shop" link="Shop all" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-7 lg:grid-cols-4">
          {PAIR.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
