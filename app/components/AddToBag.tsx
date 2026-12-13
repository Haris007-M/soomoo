"use client";

import { useEffect, useRef, useState } from "react";
import { cart } from "../lib/cart";
import { track } from "../lib/track";
import type { Product } from "../lib/products";

// Quick add on a product card. A glass pill that slides in from the right on hover (or keyboard focus);
// on touch screens it is always visible as a round bag icon. Adds the first colour in size M (or the first size).
export default function AddToBag({ product }: { product: Product }) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      disabled={product.inStock === false}
      className={`add-bag${done ? " is-done" : ""}`}
      aria-label={`Add ${product.name} to bag`}
      onClick={() => {
        cart.add({
          slug: product.slug,
          color: product.colors[0].name,
          size: product.sizes.includes("M") ? "M" : product.sizes[0],
        });
        track("add_to_bag", { product: product.slug });
        setDone(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setDone(false), 1600);
      }}
    >
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M4 7h12l-1 10H5L4 7Z" />
        <path d="M7.5 7V5.5a2.5 2.5 0 0 1 5 0V7" />
      </svg>
      <span aria-live="polite">{done ? "Added ✓" : "Add to bag"}</span>
    </button>
  );
}
