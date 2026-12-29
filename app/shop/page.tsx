import type { Metadata } from "next";
import { Suspense } from "react";
import ShopGrid from "../components/ShopGrid";
import ShopHeader from "../components/ShopHeader";
import { GridSkeleton } from "../components/Skeletons";
import AdBanner from "../components/AdBanner";
import { getProducts } from "../lib/catalog";
import { formatPrice } from "../lib/products";
import { BRAND } from "../lib/brand";
import { KEYWORDS } from "../lib/site";
import { pageMeta } from "../lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Shop",
  description: `Shop soomoo coats, jackets and hoodies. Free shipping over ${formatPrice(BRAND.store.freeShippingOver)} and free ${BRAND.store.returnDays}-day returns.`,
  path: "/shop",
  keywords: KEYWORDS.shop,
});

export default async function ShopPage() {
  const PRODUCTS = await getProducts();
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 md:px-8">
      <ShopHeader title="Shop" count={PRODUCTS.length} image="/images/looks/jacket07.webp" />
      <AdBanner placement="shop_top" className="!px-0 pb-6" />
      {/* The grid reads ?for= from the URL, so it renders inside Suspense */}
      <Suspense fallback={<GridSkeleton />}>
        <ShopGrid products={PRODUCTS} />
      </Suspense>
    </div>
  );
}
