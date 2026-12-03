import type { Metadata } from "next";
import { Suspense } from "react";
import ShopGrid from "../components/ShopGrid";
import ShopHeader from "../components/ShopHeader";
import { GridSkeleton } from "../components/Skeletons";
import { HERO_IMAGES, PRODUCTS } from "../lib/products";
import { KEYWORDS } from "../lib/site";
import { pageMeta } from "../lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Shop",
  description: "Shop soomoo coats, jackets and hoodies. Free shipping over $150 and free 30-day returns.",
  path: "/shop",
  keywords: KEYWORDS.shop,
});

export default function ShopPage() {
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 md:px-8">
      <ShopHeader title="Shop" count={PRODUCTS.length} image={HERO_IMAGES.snow} />
      {/* The grid reads ?for= from the URL, so it renders inside Suspense */}
      <Suspense fallback={<GridSkeleton />}>
        <ShopGrid products={PRODUCTS} />
      </Suspense>
    </div>
  );
}
