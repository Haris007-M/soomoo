import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "../lib/products";

// Photo (swaps to the second shot on hover), name, price and colour dots.
export default function ProductCard({ product, sizes = "(min-width: 1024px) 25vw, 50vw" }: { product: Product; sizes?: string }) {
  const [main, alt] = product.images;
  return (
    <Link href={`/product/${product.slug}`} className="reveal group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-sand">
        <Image
          src={main}
          alt={product.name}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[800ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.035]"
        />
        {alt && (
          <Image
            src={alt}
            alt=""
            fill
            sizes={sizes}
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        {product.isNew && <span className="glass absolute left-3 top-3 rounded-full px-2.5 py-1 text-[0.72rem]">New</span>}
      </div>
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
  );
}
