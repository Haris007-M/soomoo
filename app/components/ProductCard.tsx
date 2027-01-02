import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "../lib/products";
import AddToBag from "./AddToBag";

// Photo (swaps to the second shot on hover), quick "Add to bag", name, price and colour dots.
export default function ProductCard({ product, sizes = "(min-width: 1024px) 25vw, 50vw" }: { product: Product; sizes?: string }) {
  const [main, alt] = product.images;
  const href = `/product/${product.slug}`;
  return (
    <div className="reveal group relative block">
      <div data-tilt data-fly-source className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-sand">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0 block">
          {main && (
            <Image
              src={main}
              alt=""
              fill
              sizes={sizes}
              className="object-cover object-top transition-transform duration-[800ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.035]"
            />
          )}
          {alt && (
            <Image
              src={alt}
              alt=""
              fill
              sizes={sizes}
              loading="eager"
              className="object-cover object-top opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>
        {product.inStock === false && <span className="glass absolute left-3 top-3 z-[2] rounded-full px-2.5 py-1 text-[0.72rem]">Sold out</span>}
        {product.isNew && product.inStock !== false && <span className="absolute left-3 top-3 z-[2] rounded-full bg-ink px-3 py-1 text-[0.75rem] font-medium text-white">New</span>}
        <AddToBag product={product} />
      </div>
      <Link href={href} className="block">
        <div className="flex justify-between gap-2.5 px-1 pt-3 text-[0.92rem]">
          <span className="font-medium">{product.name}</span>
          <span className="whitespace-nowrap tabular-nums">{formatPrice(product.price)}</span>
        </div>
        <div className="flex gap-1.5 px-1 pt-1">
          {product.colors.map((c) => (
            <i key={c.name} title={c.name} className="h-2.5 w-2.5 rounded-full shadow-[inset_0_0_0_1px_rgba(20,20,20,.15)]" style={{ background: c.hex }} />
          ))}
        </div>
      </Link>
    </div>
  );
}
