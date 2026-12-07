"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BRAND } from "../lib/brand";
import { cart, useCart } from "../lib/cart";
import { formatPrice, getProduct } from "../lib/products";

const FREE_OVER = 150;
const SHIPPING = 12;

export default function BagView() {
  const items = useCart();
  const [waUrl, setWaUrl] = useState("");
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
          <Image src={getProduct("black-zip-hoodie")!.images[0]} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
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
        <form
          className="grid gap-2.5 border-t border-line pt-4"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const v = (k: string) => String(f.get(k) ?? "").trim();
            const lines = rows.map(
              (r, n) => `${n + 1}. ${r.p.name} (${r.color}, ${r.size}) x ${r.qty} = ${formatPrice(r.p.price * r.qty)}`,
            );
            const text = [
              "New order from the soomoo website",
              "",
              ...lines,
              "",
              `Subtotal: ${formatPrice(subtotal)}`,
              `Shipping: ${ship ? formatPrice(ship) : "Free"}`,
              `Total: ${formatPrice(subtotal + ship)}`,
              "",
              `Name: ${v("name")}`,
              `Phone: ${v("phone")}`,
              `City: ${v("city")}`,
              `Address: ${v("address")}`,
            ].join("\n");
            const url = `https://wa.me/${BRAND.store.whatsapp}?text=${encodeURIComponent(text)}`;
            setWaUrl(url);
            window.open(url, "_blank", "noopener");
          }}
        >
          <p className="font-medium">Your details</p>
          {[
            { name: "name", label: "Full name", type: "text", auto: "name" },
            { name: "phone", label: "Phone number", type: "tel", auto: "tel" },
            { name: "city", label: "City", type: "text", auto: "address-level2" },
          ].map((x) => (
            <input
              key={x.name}
              name={x.name}
              type={x.type}
              required
              autoComplete={x.auto}
              placeholder={x.label}
              aria-label={x.label}
              className="h-12 rounded-full border border-line bg-white/70 px-5 text-base outline-none focus:border-ink"
            />
          ))}
          <textarea
            name="address"
            required
            rows={3}
            autoComplete="street-address"
            placeholder="Full address"
            aria-label="Full address"
            className="rounded-3xl border border-line bg-white/70 px-5 py-3 text-base outline-none focus:border-ink"
          />
          <button type="submit" className="flex h-[52px] items-center justify-between rounded-full bg-[#25D366] px-[26px] text-[0.95rem] font-medium text-[#06361a]">
            Order on WhatsApp <span aria-hidden="true">→</span>
          </button>
          {waUrl && (
            <a href={waUrl} target="_blank" rel="noopener" className="text-sm underline">
              WhatsApp didn’t open? Tap here
            </a>
          )}
          <small className="text-muted">Your order opens in WhatsApp already written. Press Send there to place it. We confirm on the same number.</small>
        </form>
      </aside>
    </div>
  );
}
