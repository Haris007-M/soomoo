"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { cart } from "../lib/cart";
import { flyToBag } from "../lib/fly";
import { track } from "../lib/track";
import { BRAND } from "../lib/brand";
import { formatPrice, type Product } from "../lib/products";

export default function ProductBuy({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0].name);
  const [size, setSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [needSize, setNeedSize] = useState(false);
  const sizesRef = useRef<HTMLDivElement>(null);

  const add = () => {
    if (!size) {
      setNeedSize(true);
      // Shake the ringed sizes on every press, not just the first.
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        sizesRef.current?.animate(
          { transform: [0, -7, 7, -5, 5, -2, 0].map((x) => `translateX(${x}px)`) },
          { duration: 420, easing: "ease-in-out" },
        );
      }
      return;
    }
    cart.add({ slug: product.slug, color, size });
    track("add_to_bag", { product: product.slug });
    setAdded(true);
    flyToBag(document.querySelector("[data-fly-source]"));
  };

  return (
    <div className="grid gap-[22px]">
      <div>
        {product.isNew && <p className="mb-2.5 text-sm text-muted">New in</p>}
        <h1 className="font-serif text-[clamp(2.6rem,4.6vw,4.2rem)] leading-[0.92]">{product.name}</h1>
        <p className="mt-3 text-xl tabular-nums">{formatPrice(product.price)}</p>
      </div>
      <p className="text-muted">{product.description}</p>

      <div>
        <p className="mb-2.5 text-sm text-muted">Colour — {color}</p>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((c) => (
            <button
              key={c.name}
              type="button"
              aria-label={c.name}
              aria-pressed={color === c.name}
              onClick={() => {
                setColor(c.name);
                setAdded(false);
              }}
              className={`h-10 w-10 rounded-full shadow-[inset_0_0_0_1px_rgba(20,20,20,.15)] outline-2 outline-offset-[3px] transition-transform active:scale-90 ${color === c.name ? "outline outline-ink" : "outline-transparent"}`}
              style={{ background: c.hex }}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2.5 text-sm text-muted">Size</p>
        {/* Pressing "Add to bag" without a size rings all the sizes, shakes them and says so beside them. */}
        <div className="-m-2 flex flex-wrap items-center gap-x-2 gap-y-1">
          <div
            ref={sizesRef}
            role="group"
            aria-label="Size"
            className={`flex flex-wrap gap-2 rounded-[30px] border-[1.5px] p-1.5 transition-colors duration-300 ${needSize ? "border-[#d22f27]" : "border-transparent"}`}
          >
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => {
                  setSize(s);
                  setAdded(false);
                  setNeedSize(false);
                }}
                className={`h-11 min-w-[52px] rounded-full border px-3 text-[0.9rem] transition active:scale-95 ${size === s ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}
              >
                {s}
              </button>
            ))}
          </div>
          <span role="status" className="text-sm text-[#d22f27]">
            {needSize && "Choose a size"}
          </span>
        </div>
      </div>

      <div>
        {/* One pill. After adding it splits in half: "Added to bag" (press again for one more) and "View cart". */}
        <div className="buy-pill" data-added={added || undefined}>
          <button type="button" onClick={add} disabled={product.inStock === false} aria-label={added ? "Added to bag. Add one more" : undefined} className="buy-add">
            {product.inStock === false ? "Sold out" : added ? "Added to bag" : "Add to bag"}{" "}
            <span key={String(added)} className="buy-mark" aria-hidden="true">
              {added ? "✓" : "→"}
            </span>
          </button>
          <Link href="/bag" inert={!added} className="buy-view">
            View cart <span aria-hidden="true">→</span>
          </Link>
        </div>
        <p className="min-h-[1.2em] pt-2 text-sm" aria-live="polite">
          {added ? <span className="sr-only">Added to bag</span> : null}
        </p>
      </div>

      <div>
        <Acc title="Details" open>
          <ul className="list-disc pl-5">
            {product.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </Acc>
        <Acc title="Shipping & returns">Free shipping over {formatPrice(BRAND.store.freeShippingOver)}. Free returns within {BRAND.store.returnDays} days.</Acc>
        <Acc title="Size & fit">True to size. Size up for a looser fit over knitwear.</Acc>
      </div>
    </div>
  );
}

function Acc({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="acc group border-t border-line py-3.5">
      <summary className="flex cursor-pointer list-none justify-between font-medium [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden="true" className="font-normal">
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">–</span>
        </span>
      </summary>
      <div className="mt-2.5 text-[0.92rem] text-muted">{children}</div>
    </details>
  );
}
