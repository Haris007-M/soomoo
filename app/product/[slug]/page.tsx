import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ProductBuy from "../../components/ProductBuy";
import { ProductSkeleton } from "../../components/Skeletons";
import ProductCard from "../../components/ProductCard";
import { SectionHead } from "../../components/Sections";
import JsonLd from "../../components/JsonLd";
import { bySlug, getProducts } from "../../lib/catalog";
import { KEYWORDS, SITE_NAME, SITE_URL } from "../../lib/site";
import { pageMeta } from "../../lib/seo";
import { BRAND } from "../../lib/brand";

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug(await getProducts(), slug);
  return p
    ? pageMeta({ title: p.name, description: p.description, path: `/product/${p.slug}`, keywords: [p.name.toLowerCase(), `buy ${p.name.toLowerCase()}`, p.category, ...KEYWORDS.product], image: p.images[0] })
    : { title: "Not found" };
}

// The page shell renders instantly; the product-specific part streams in (keeps navigations instant).
export default function ProductPage({ params }: PageProps<"/product/[slug]">) {
  return (
    <div className="page-in mx-auto w-full max-w-[1400px] px-4 pt-[110px] md:px-8">
      <Suspense fallback={<ProductSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>
    </div>
  );
}

async function ProductDetails({ params }: { params: PageProps<"/product/[slug]">["params"] }) {
  const { slug } = await params;
  const PRODUCTS = await getProducts();
  const product = bySlug(PRODUCTS, slug);
  if (!product) notFound();
  // Same category first, then the rest, four in all.
  const related = PRODUCTS.filter((p) => p.slug !== product.slug && p.category === product.category)
    .concat(PRODUCTS.filter((p) => p.category !== product.category))
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: product.images,
        category: product.category,
        brand: { "@type": "Brand", name: SITE_NAME },
        offers: {
          "@type": "Offer",
          price: product.price,
          priceCurrency: BRAND.store.code,
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          url: `${SITE_URL}/product/${product.slug}`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Shop", item: `${SITE_URL}/shop` },
          { "@type": "ListItem", position: 2, name: product.category, item: `${SITE_URL}/shop/${product.category}` },
          { "@type": "ListItem", position: 3, name: product.name, item: `${SITE_URL}/product/${product.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <nav aria-label="Breadcrumb" className="mb-[18px] text-sm text-muted">
        <Link href="/shop">Shop</Link> /{" "}
        <Link href={`/shop/${product.category}`} className="capitalize">
          {product.category}
        </Link>
      </nav>

      <div className="grid items-start gap-[clamp(20px,4vw,56px)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="grid grid-cols-2 gap-2.5">
          {product.images.map((src, i) => (
            <div key={src} className={`relative aspect-[3/4] overflow-hidden rounded-[1.75rem] bg-sand ${i === 0 ? "max-md:col-span-2" : ""}`}>
              <Image
                src={src}
                alt={i === 0 ? product.name : `${product.name}, second view`}
                fill
                preload={i === 0}
                sizes="(min-width: 1024px) 28vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="lg:sticky lg:top-[100px]">
          <ProductBuy product={product} />
        </div>
      </div>

      <section className="pt-[clamp(48px,6vw,96px)]" aria-label="You may also like">
        <SectionHead title="You may also like" href="/shop" link="Shop all" />
        <div className="grid grid-cols-2 gap-x-3 gap-y-7 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
