import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import ShopGrid from "../../components/ShopGrid";
import ShopHeader from "../../components/ShopHeader";
import { GridSkeleton } from "../../components/Skeletons";
import { getProducts, inCategory } from "../../lib/catalog";
import { CATEGORIES, formatPrice, isCategory } from "../../lib/products";
import { BRAND } from "../../lib/brand";
import { KEYWORDS } from "../../lib/site";
import { pageMeta } from "../../lib/seo";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[category]">): Promise<Metadata> {
  const { category } = await params;
  const c = CATEGORIES.find((x) => x.slug === category);
  if (!c) return { title: "Shop" };
  const n = c.name.toLowerCase();
  return pageMeta({
    title: c.name,
    description: `Shop soomoo ${n}: ${c.note.toLowerCase()}. Free shipping over ${formatPrice(BRAND.store.freeShippingOver)}, free ${BRAND.store.returnDays}-day returns.`,
    path: `/shop/${c.slug}`,
    keywords: [`shop ${n}`, `mens ${n}`, ...KEYWORDS.shop],
    image: c.header,
  });
}

// The page shell renders instantly; the category-specific part streams in (keeps navigations instant).
export default function CategoryPage({ params }: PageProps<"/shop/[category]">) {
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 md:px-8">
      <Suspense fallback={<GridSkeleton withHeader />}>
        <Category params={params} />
      </Suspense>
    </div>
  );
}

async function Category({ params }: { params: PageProps<"/shop/[category]">["params"] }) {
  const { category } = await params;
  if (!isCategory(category)) notFound();
  const c = CATEGORIES.find((x) => x.slug === category)!;
  const list = inCategory(await getProducts(), category);
  return (
    <>
      <ShopHeader title={c.name} count={list.length} image={c.header} current={c.slug} />
      <ShopGrid products={list} />
    </>
  );
}
