"use client";

import Image from "next/image";
import Link from "next/link";
import { cart, useCart } from "../lib/cart";
import { formatPrice, getProduct } from "../lib/products";

const FREE_OVER = 150;
const SHIPPING = 12;

export default function BagView() {
  const items = useCart();
  const rows = items.flatMap((i) => {
    const p = getProduct(i.slug);
    return p ? [{ ...i, p }] : [];
  });
  const subtotal = rows.reduce((n, r) => n + r.p.price * r.qty, 0);
  const ship = subtotal >= FREE_OVER ? 0 : SHIPPING;

  if (rows.length === 0) {
    return (
      <div className="grid items-center gap-6 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-sand">
          <Image src={getProduct("soft-hoodie-lilac")!.images[0]} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 className="font-serif text-[clamp(2.4rem,4.4vw,4rem)] leading-[0.95]">Your bag is empty.</h2>
          <p className="mt-3 text-muted">Find your next favourite layer.</p>
          <Link href="/shop" className="mt-6 inline-flex h-[52px] items-center gap-3 rounded-full bg-ink px-[26px] text-[0.95rem] text-white">
            Start shopping <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <ul className="grid gap-2.5">
        {rows.map((r) => {
          const key = { slug: r.slug, color: r.color, size: r.size };
          return (
            <li
              key={`${r.slug}-${r.color}-${r.size}`}
              className="grid grid-cols-[76px_minmax(0,1fr)_auto] items-center gap-4 rounded-3xl border border-line bg-white/55 p-3 md:grid-cols-[96px_minmax(0,1fr)_auto]"
            >
              <Link href={`/product/${r.slug}`} className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-sand">
                <Image src={r.p.images[0]} alt={r.p.name} fill sizes="96px" className="object-cover" />
              </Link>
              <div>
                <Link href={`/product/${r.slug}`} className="font-medium">
                  {r.p.name}
                </Link>
                <p className="text-sm text-muted">
                  {r.color} · {r.size}
                </p>
                <div className="mt-2 flex items-center">
                  <span className="inline-flex items-center gap-1 rounded-full border border-line">
                    <button type="button" aria-label="One less" onClick={() => cart.setQty(key, Math.max(1, r.qty - 1))} className="h-9 w-9 rounded-full">
                      −
                    </button>
                    <span className="tabular-nums">{r.qty}</span>
                    <button type="button" aria-label="One more" onClick={() => cart.setQty(key, r.qty + 1)} className="h-9 w-9 rounded-full">
                      +
                    </button>
                  </span>
                  <button type="button" onClick={() => cart.setQty(key, 0)} className="ml-2.5 text-sm text-muted underline">
                    Remove
                  </button>
                </div>
              </div>
              <span className="whitespace-nowrap tabular-nums">{formatPrice(r.p.price * r.qty)}</span>
            </li>
          );
        })}
      </ul>
      <aside className="grid gap-3 rounded-[1.75rem] border border-line bg-white/60 p-6 lg:sticky lg:top-[100px]">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="tabular-nums">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span className="tabular-nums">{ship ? formatPrice(ship) : "Free"}</span>
        </div>
        <div className="flex justify-between border-t border-line pt-3 font-medium">
          <span>Total</span>
          <span className="tabular-nums">{formatPrice(subtotal + ship)}</span>
        </div>
        <button type="button" disabled className="flex h-[52px] cursor-not-allowed items-center justify-between rounded-full bg-ink px-[26px] text-[0.95rem] text-white opacity-50">
          Checkout <span aria-hidden="true">→</span>
        </button>
        <small className="text-muted">Checkout opens with the store launch.</small>
      </aside>
    </div>
  );
}
