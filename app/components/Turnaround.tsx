import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "../lib/products";

// One jacket on a four-sided 3D block: front, side, back, side. The section pins and scrolling turns it
// (CSS only, see "3D motion" in globals.css). Product photos are ordered worn front, flat front, flat back,
// worn back, then the two sides.
export default function Turnaround({ product }: { product: Product }) {
  const [front, , , back, sideA, sideB] = product.images;
  if (!front || !back || !sideA || !sideB) return null;
  const faces = [front, sideB, back, sideA];
  return (
    <section className="turn-track mt-[clamp(48px,6vw,96px)]" aria-label="See every side">
      <div className="turn-pin mx-auto grid w-full max-w-[1400px] items-center gap-6 px-4 md:grid-cols-[1fr_1.2fr] md:px-8">
        <div className="relative z-10">
          <h2 className="font-serif text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[-0.02em]">
            See every <em>side.</em>
          </h2>
          <p className="mt-4 max-w-[22em] text-muted max-md:hidden">Front, side and back. Keep scrolling to turn the jacket around.</p>
          <Link href={`/product/${product.slug}`} className="mt-5 inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full bg-ink px-5 text-sm text-white md:mt-8 md:px-6 md:text-base">
            {product.name} — {formatPrice(product.price)} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="turn-stage">
          <div className="turn-block">
            {faces.map((src, i) => (
              <div key={src} className="turn-face" style={{ transform: `rotateY(${i * 90}deg) translateZ(calc(var(--w) / 2))` }}>
                <Image src={src} alt={i === 0 ? `${product.name}, worn` : ""} fill sizes="(min-width: 768px) 440px, 70vw" className="object-cover object-top" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
