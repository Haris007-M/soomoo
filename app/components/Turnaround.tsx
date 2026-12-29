import Link from "next/link";
import { formatPrice, type Product } from "../lib/products";
import JacketViewer from "./JacketViewer";

// "See every side": one jacket, four views, with dots on its details.
// Product photos are ordered worn front, flat front, flat back, worn back, worn right, worn left.
export default function Turnaround({ product, className }: { product: Product; className: string }) {
  const [front, , , back, right, left] = product.images;
  if (!front || !back || !right || !left) return null;
  return (
    <section className={className} aria-label="See every side">
      <JacketViewer photos={[front, left, back, right]} name={product.name}>
        <h2 className="font-serif text-[clamp(3rem,6.5vw,5.75rem)] leading-[0.9] tracking-[-0.02em]">
          See <br className="max-lg:hidden" />
          every <em>side.</em>
        </h2>
        <p className="mt-4 max-w-[22em] text-muted lg:text-[clamp(0.85rem,1.15vw,1rem)]">Tap a view to turn the jacket, or a dot to see the detail.</p>
        <Link href={`/product/${product.slug}`} aria-label={`Shop the ${product.name}, ${formatPrice(product.price)}`} className="mt-5 inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full bg-ink px-6 text-white">
          Shop — {formatPrice(product.price)} <span aria-hidden="true">→</span>
        </Link>
      </JacketViewer>
    </section>
  );
}
