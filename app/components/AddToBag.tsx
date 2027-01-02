"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cart } from "../lib/cart";
import { flyToBag } from "../lib/fly";
import { formatPrice, type Product } from "../lib/products";
import { track } from "../lib/track";

// Quick add on a product card. The glass pill slides in on hover (a round bag icon on touch screens). Hovering,
// tapping or pressing it opens a panel over this card's photo with the colour, size and an icon button that
// sends the piece to the bag, so nobody has to open the product page.
export default function AddToBag({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [color, setColor] = useState(product.colors[0].name);
  const [size, setSize] = useState(product.sizes.includes("M") ? "M" : product.sizes[0]);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const byKeyboard = useRef(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const doneTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(
    () => () => {
      clearTimeout(hoverTimer.current);
      clearTimeout(doneTimer.current);
    },
    [],
  );

  // While open: leaving the card, pressing outside it, tabbing out or Escape closes the panel.
  useEffect(() => {
    const card = panel.current?.parentElement;
    if (!open || !card) return;
    if (byKeyboard.current) panel.current?.querySelector<HTMLElement>("a, button")?.focus();
    let leave: ReturnType<typeof setTimeout> | undefined;
    const close = () => setOpen(false);
    const onEnter = () => clearTimeout(leave);
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") leave = setTimeout(close, 180);
    };
    const onDown = (e: PointerEvent) => {
      if (!card.contains(e.target as Node)) close();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (e.relatedTarget && !card.contains(e.relatedTarget as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (card.contains(document.activeElement)) trigger.current?.focus();
      close();
    };
    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("pointerleave", onLeave);
    card.addEventListener("focusout", onFocusOut);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(leave);
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("pointerleave", onLeave);
      card.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const add = (e: React.MouseEvent) => {
    cart.add({ slug: product.slug, color, size });
    track("add_to_bag", { product: product.slug });
    flyToBag(panel.current?.parentElement ?? null);
    setDone(true);
    const touch = (e.nativeEvent as PointerEvent).pointerType === "touch";
    clearTimeout(doneTimer.current);
    doneTimer.current = setTimeout(() => {
      setDone(false);
      if (touch) setOpen(false);
    }, 1300);
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        disabled={product.inStock === false}
        className="add-bag"
        aria-label={`Add ${product.name} to bag: choose colour and size`}
        aria-expanded={open}
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          byKeyboard.current = false;
          hoverTimer.current = setTimeout(() => setOpen(true), 120);
        }}
        onPointerLeave={() => clearTimeout(hoverTimer.current)}
        onClick={(e) => {
          byKeyboard.current = e.detail === 0;
          setOpen(true);
        }}
      >
        <Bag />
        <span>Add to bag</span>
      </button>

      <div ref={panel} className="quick" data-open={open || undefined} role="group" aria-label={`Choose options for ${product.name}`}>
        <div className="quick-body">
          <div className="pr-7 [@media(hover:hover)]:pr-0">
            <Link href={`/product/${product.slug}`} className="line-clamp-2 text-[0.9rem] font-medium leading-tight">
              {product.name}
            </Link>
            <p className="mt-0.5 text-[0.85rem] tabular-nums">{formatPrice(product.price)}</p>
          </div>
          <p className="quick-wide text-[0.82rem] leading-snug text-muted">{product.description}</p>
          <div>
            <p className="quick-wide mb-1.5 text-[0.78rem] text-muted">Colour — {color}</p>
            <div className="flex flex-wrap gap-2.5 p-1">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  aria-label={c.name}
                  aria-pressed={color === c.name}
                  onClick={() => setColor(c.name)}
                  className={`h-6 w-6 rounded-full shadow-[inset_0_0_0_1px_rgba(20,20,20,.15)] outline-2 outline-offset-2 ${color === c.name ? "outline outline-ink" : "outline-transparent"}`}
                  style={{ background: c.hex }}
                />
              ))}
            </div>
          </div>
          <div>
            <p className="quick-wide mb-1.5 text-[0.78rem] text-muted">Size</p>
            <div className="flex flex-wrap gap-1.5">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-label={`Size ${s}`}
                  aria-pressed={size === s}
                  onClick={() => setSize(s)}
                  className={`h-9 min-w-10 rounded-full border px-2.5 text-[0.82rem] transition-colors ${size === s ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-ink"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[0.78rem] text-muted" aria-live="polite">
            {done ? "Added to bag" : `${color} · ${size}`}
          </span>
          <button type="button" onClick={add} aria-label={`Add ${product.name}, ${color}, size ${size}, to bag`} title="Add to bag" className="quick-send">
            {done ? <span aria-hidden="true">✓</span> : <Bag plus />}
          </button>
        </div>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="absolute right-1 top-1 grid h-10 w-10 place-items-center [@media(hover:hover)]:hidden">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="m2 2 10 10M12 2 2 12" />
          </svg>
        </button>
      </div>
    </>
  );
}

function Bag({ plus }: { plus?: boolean }) {
  return (
    <svg width={plus ? 19 : 16} height={plus ? 19 : 16} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4 7h12l-1 10H5L4 7Z" />
      <path d="M7.5 7V5.5a2.5 2.5 0 0 1 5 0V7" />
      {plus && <path d="M10 9.7v4.6M7.7 12h4.6" />}
    </svg>
  );
}
