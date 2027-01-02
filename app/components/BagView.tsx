"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { checkCoupon, placeOrder } from "../bag/actions";
import { cart, useCart } from "../lib/cart";
import { shippingFor } from "../lib/money";
import { CODE_KEY } from "../lib/track";
import { bySlug, formatPrice, type Product } from "../lib/products";

type Done = { orderNo: number | null; saved: boolean; total: number; waUrl: string };

const noSub = () => () => {};

export default function BagView({ products, channelUrl }: { products: Product[]; channelUrl?: string }) {
  const items = useCart();
  // A code from a shared link (for example in the WhatsApp channel) is filled in and applied for the customer.
  const saved = useSyncExternalStore(noSub, () => localStorage.getItem(CODE_KEY) ?? "", () => "");
  const [typed, setTyped] = useState<string | null>(null);
  const coupon = typed ?? saved;
  const autoTried = useRef(false);
  const [applied, setApplied] = useState<{ code: string; discount: number } | null>(null);
  const [couponMsg, setCouponMsg] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState<Done | null>(null);
  const [pending, start] = useTransition();

  const rows = items.flatMap((i) => {
    const p = bySlug(products, i.slug);
    return p ? [{ ...i, p }] : [];
  });
  const subtotal = rows.reduce((n, r) => n + r.p.price * r.qty, 0);
  const discount = applied ? Math.min(applied.discount, subtotal) : 0;
  const ship = shippingFor(subtotal);
  const total = subtotal - discount + ship;
  const soldOut = rows.filter((r) => r.p.inStock === false);

  const applyCoupon = () =>
    start(async () => {
      const r = await checkCoupon(coupon, subtotal);
      setCouponMsg(r.message);
      setApplied(r.valid ? { code: coupon.trim().toUpperCase(), discount: r.discount } : null);
    });

  useEffect(() => {
    if (saved && typed === null && subtotal > 0 && !autoTried.current) {
      autoTried.current = true;
      applyCoupon();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [saved, typed, subtotal]);

  // If the bag changes after a code was applied, check the code again so the discount always matches the bag.
  const appliedCode = applied?.code;
  useEffect(() => {
    if (!appliedCode) return;
    let live = true;
    checkCoupon(appliedCode, subtotal).then((r) => {
      if (!live) return;
      setApplied(r.valid ? { code: appliedCode, discount: r.discount } : null);
      setCouponMsg(r.message);
    });
    return () => {
      live = false;
    };
  }, [appliedCode, subtotal]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    // Open the tab now (inside the tap) so phones don't block it; it is pointed at WhatsApp once the order is saved.
    const tab = window.open("", "_blank");
    start(async () => {
      const r = await placeOrder({
        name: v("name"),
        phone: v("phone"),
        city: v("city"),
        address: v("address"),
        coupon: applied?.code,
        source: sessionStorage.getItem("soomoo-src") ?? undefined,
        lines: rows.map((x) => ({ slug: x.slug, color: x.color, size: x.size, qty: x.qty })),
      });
      if (!r.ok) {
        tab?.close();
        setError(r.error);
        return;
      }
      if (tab) tab.location.href = r.waUrl;
      setDone({ orderNo: r.orderNo, saved: r.saved, total: r.total, waUrl: r.waUrl });
      localStorage.removeItem(CODE_KEY);
      cart.clear();
    });
  };

  if (done) {
    return (
      <div className="mx-auto max-w-xl rounded-[1.75rem] border border-line bg-white/60 p-8 text-center">
        <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.95]">{done.orderNo ? `Order #${done.orderNo}` : "Almost done."}</h2>
        <p className="mt-3 text-muted">
          Your order is written and waiting in WhatsApp. <b className="font-medium text-ink">Press Send there to place it.</b> We confirm on the same chat.
        </p>
        <p className="mt-2 tabular-nums">Total {formatPrice(done.total)}</p>
        <a href={done.waUrl} target="_blank" rel="noopener" className="mt-6 inline-flex h-[52px] items-center gap-3 rounded-full bg-[#25D366] px-[26px] text-[0.95rem] font-medium text-[#06361a]">
          Open WhatsApp <span aria-hidden="true">→</span>
        </a>
        <p className="mt-4">
          <Link href="/shop" className="text-sm underline">
            Keep shopping
          </Link>
        </p>
      </div>
    );
  }

  if (rows.length === 0) {
    const pic = products.find((p) => p.images[0])?.images[0];
    return (
      <div className="grid items-center gap-6 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-sand">
          {pic && <Image src={pic} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />}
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
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <ul className="grid gap-2.5">
        {rows.map((r) => {
          const key = { slug: r.slug, color: r.color, size: r.size };
          return (
            <li
              key={`${r.slug}-${r.color}-${r.size}`}
              className="grid grid-cols-[76px_minmax(0,1fr)_auto] items-center gap-4 rounded-3xl border border-line bg-white/55 p-3 md:grid-cols-[96px_minmax(0,1fr)_auto]"
            >
              <Link href={`/product/${r.slug}`} className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-sand">
                {r.p.images[0] && <Image src={r.p.images[0]} alt={r.p.name} fill sizes="96px" className="object-cover object-top" />}
              </Link>
              <div>
                <Link href={`/product/${r.slug}`} className="font-medium">
                  {r.p.name}
                </Link>
                <p className="text-sm text-muted">
                  {r.color} · {r.size}
                </p>
                {r.p.inStock === false && <p className="text-sm text-[#a2412f]">Sold out. Remove it to order.</p>}
                <div className="mt-2 flex items-center">
                  <span className="inline-flex items-center gap-1 rounded-full border border-line">
                    <button type="button" aria-label="One less" onClick={() => cart.setQty(key, Math.max(1, r.qty - 1))} className="h-9 w-9 rounded-full">
                      −
                    </button>
                    <span className="tabular-nums">{r.qty}</span>
                    <button type="button" aria-label="One more" onClick={() => cart.setQty(key, Math.min(20, r.qty + 1))} className="h-9 w-9 rounded-full">
                      +
                    </button>
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between gap-3 self-stretch py-1">
                <span className="whitespace-nowrap tabular-nums">{formatPrice(r.p.price * r.qty)}</span>
                <button
                  type="button"
                  onClick={() => cart.setQty(key, 0)}
                  aria-label={`Remove ${r.p.name}, ${r.color}, size ${r.size}`}
                  title="Remove"
                  className="grid h-10 w-10 place-items-center rounded-full bg-[#d22f27]/10 text-[#d22f27] transition-colors hover:bg-[#d22f27] hover:text-white"
                >
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3.5 5.5h13M8 5.5V3.5h4v2M5 5.5l.8 11h8.4l.8-11M8.3 8.5v5M11.7 8.5v5" />
                  </svg>
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <aside className="grid grid-cols-[minmax(0,1fr)] gap-3 rounded-[1.75rem] border border-line bg-white/60 p-6 lg:sticky lg:top-[100px]">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="tabular-nums">{formatPrice(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-[#2f6b3f]">
            <span>Discount ({applied?.code})</span>
            <span className="tabular-nums">−{formatPrice(discount)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Shipping</span>
          <span className="tabular-nums">{ship ? formatPrice(ship) : "Free"}</span>
        </div>
        <div className="flex justify-between border-t border-line pt-3 font-medium">
          <span>Total</span>
          <span className="tabular-nums">{formatPrice(total)}</span>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-1.5 border-t border-line pt-4">
          <div className="flex gap-2">
            <input
              value={coupon}
              onChange={(e) => {
                setTyped(e.target.value.toUpperCase());
                setApplied(null);
                setCouponMsg("");
              }}
              placeholder="Discount code"
              aria-label="Discount code"
              maxLength={40}
              className="h-12 min-w-0 flex-1 rounded-full border border-line bg-white/70 px-5 text-base uppercase outline-none focus:border-ink"
            />
            <button type="button" onClick={applyCoupon} disabled={pending || !coupon.trim()} className="h-12 rounded-full border border-ink px-5 text-[0.9rem] disabled:opacity-40">
              Apply
            </button>
          </div>
          <p className={`min-h-[1.2em] text-sm ${applied ? "text-[#2f6b3f]" : "text-[#a2412f]"}`} aria-live="polite">
            {couponMsg}
          </p>
          {channelUrl && !applied && (
            <p className="text-sm text-muted">
              Need a code?{" "}
              <a href={channelUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                Get one on our WhatsApp channel
              </a>
            </p>
          )}
        </div>

        <form className="grid grid-cols-[minmax(0,1fr)] gap-2.5 border-t border-line pt-4" onSubmit={submit}>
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
          <button
            type="submit"
            disabled={pending || soldOut.length > 0}
            className="flex h-[52px] items-center justify-between rounded-full bg-[#25D366] px-[26px] text-[0.95rem] font-medium text-[#06361a] disabled:opacity-50"
          >
            {pending ? "Placing your order…" : "Order on WhatsApp"} <span aria-hidden="true">→</span>
          </button>
          <p className="min-h-[1.2em] text-sm text-[#a2412f]" role="alert">
            {error}
          </p>
          <small className="text-muted">Your order opens in WhatsApp already written. Press Send there to place it. We confirm on the same number.</small>
        </form>
      </aside>
    </div>
  );
}
