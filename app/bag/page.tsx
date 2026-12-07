import type { Metadata } from "next";
import { pageMeta } from "../lib/seo";
import BagView from "../components/BagView";
import ProductCard from "../components/ProductCard";
import { SectionHead } from "../components/Sections";
import { getProduct, type Product } from "../lib/products";

export const metadata: Metadata = pageMeta({
  title: "Bag",
  description: "Your soomoo bag: review pieces, sizes and totals before checkout.",
  path: "/bag",
  noindex: true,
});

const PAIR = ["heavy-hoodie-rust", "field-bomber", "leather-flight-jacket", "black-zip-hoodie"].map((s) => getProduct(s) as Product);

export default function BagPage() {
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 pt-[110px] md:px-8">
      <h1 className="mb-7 font-serif text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.88] tracking-[-0.02em]">Bag</h1>
      <BagView />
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
