"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cart } from "../lib/cart";
import { LOOKS } from "../lib/looks";
import { bySlug, formatPrice, type Product } from "../lib/products";

const N = LOOKS.length;
const STEP = (Math.PI * 2) / N;
const wrapIdx = (n: number) => ((Math.round(n) % N) + N) % N;
// Open on a middle look, so there are looks on both sides from the start.
const START = Math.floor((N - 1) / 2);
// The lineup runs one way: first look to last look, then it stops (no looping).
const clamp = (n: number) => Math.max(0, Math.min(N - 1, n));

// "Try the Look": models stand on a 3D ring. The arrows on each side (or the arrow keys) turn it;
// the look at the front is sharp and shoppable, the rest shrink, blur and fade behind.
export default function LookRing({ products: catalogue }: { products: Product[] }) {
  const [active, setActive] = useState(START);
  const [added, setAdded] = useState(-1);
  const stageRef = useRef<HTMLDivElement>(null);
  const modelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const s = useRef({ rot: START, target: START });

  const nudge = (by: number) => {
    const st = s.current;
    st.target = clamp(Math.round(st.target) + by);
  };
  // Animation loop: ease rotation toward its target and place every model on the ring.
  useEffect(() => {
    const st = s.current;
    const stage = stageRef.current;
    if (!stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let shown = -1;
    let last = performance.now();
    const frame = (now: number) => {
      // Time-based easing so the ring turns at the same speed on slow or high-refresh screens.
      const dt = Math.min(now - last, 100);
      last = now;
      st.rot += (st.target - st.rot) * (reduce ? 1 : 1 - Math.pow(0.9, dt / 16.7));
      if (Math.abs(st.target - st.rot) < 0.0005) st.rot = st.target;
      const R = Math.min(stage.clientWidth * 0.4, 460);
      modelRefs.current.forEach((m, i) => {
        if (!m) return;
        // Looks more than half a turn away stay hidden behind, so the last look never shows the first beside it.
        const a = Math.max(-Math.PI, Math.min(Math.PI, (i - st.rot) * STEP));
        const t = (Math.cos(a) + 1) / 2;
        // Middle model biggest; the two beside it ~80%, the next two ~50%, the back ones smallest.
        const scale = 0.4 + 0.6 * t ** 2.6;
        m.style.transform = `translate(-50%,-50%) translateX(${(Math.sin(a) * R).toFixed(1)}px) scale(${scale.toFixed(3)})`;
        // Only the front look and its two neighbours show; the ones behind fade out completely.
        m.style.opacity = ((0.18 + 0.82 * t ** 2.2) * Math.min(1, Math.max(0, (t - 0.5) / 0.25))).toFixed(3);
        m.style.filter = t > 0.97 ? "none" : `blur(${((1 - t) * 3.5).toFixed(2)}px) grayscale(${Math.round((1 - t) * 60)}%)`;
        m.style.zIndex = String(Math.round(t * 100));
      });
      const front = wrapIdx(st.rot);
      if (front !== shown) {
        shown = front;
        setActive(front);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
    };
  }, []);

  const look = LOOKS[active];
  const product = bySlug(catalogue, look.product);
  const products = product ? [product] : [];

  const addLook = () => {
    products.forEach((p) =>
      cart.add({ slug: p.slug, color: p.colors[0].name, size: p.sizes.includes("M") ? "M" : p.sizes[0] }),
    );
    setAdded(active);
  };

  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div
        ref={stageRef}
        tabIndex={0}
        aria-label="Lineup of looks. Use the left and right arrow keys to turn it."
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") nudge(-1);
          if (e.key === "ArrowRight") nudge(1);
        }}
        className="relative h-[clamp(440px,62svh,620px)] select-none overflow-hidden rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_45%,#ffffff,#f3f1ec_72%)] outline-none focus-visible:ring-2 focus-visible:ring-ink"
      >
        {LOOKS.map((l, i) => (
          <div
            key={l.name}
            ref={(el) => {
              modelRefs.current[i] = el;
            }}
            aria-hidden="true"
            style={{ height: `${78 * (l.scale ?? 1)}%`, top: `${50 + 39 * (1 - (l.scale ?? 1))}%` }}
            className="absolute left-1/2 origin-center will-change-transform"
          >
            {/* Cut-out model (transparent background), full length, centred on the ring */}
            <Image
              src={l.image}
              alt=""
              width={l.w}
              height={l.h}
              draggable={false}
              sizes="(min-width: 1024px) 20vw, 40vw"
              className="pointer-events-none block h-full w-auto max-w-none"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={() => nudge(-1)}
          disabled={active === 0}
          aria-label="Previous look"
          className="glass absolute left-4 top-1/2 z-[200] grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full transition-opacity disabled:opacity-35 md:left-6"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          disabled={active === N - 1}
          aria-label="Next look"
          className="glass absolute right-4 top-1/2 z-[200] grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full transition-opacity disabled:opacity-35 md:right-6"
        >
          →
        </button>

        <div className="absolute inset-x-6 bottom-4 z-[200] grid h-11 grid-cols-[1fr_auto_1fr] items-center gap-3 text-sm">
          <span />
          <div className="flex gap-1.5" aria-hidden="true">
            {LOOKS.map((l, i) => (
              <span key={l.name} className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-ink" : "w-1.5 bg-ink/20"}`} />
            ))}
          </div>
          <span className="justify-self-end tabular-nums">
            {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
          </span>
        </div>
      </div>

      <aside className="flex flex-col rounded-[2rem] border border-line bg-white/60 p-6" aria-live="polite">
        <p className="text-sm text-muted">In this look</p>
        <div key={look.name} className="flex flex-1 flex-col animate-[fadeUp_.45s_ease-out]">
          <h3 className="mt-1.5 font-serif text-4xl leading-none">{look.name}</h3>
          {product && (
            <>
              {/* The piece as worn: the model photo, large, linked to the product */}
              <Link
                href={`/product/${product.slug}`}
                aria-label={`${product.name} as worn`}
                className="relative mb-3 mt-4 block min-h-[240px] flex-1 overflow-hidden rounded-[22px] bg-[radial-gradient(ellipse_at_50%_35%,#ffffff,#eeeae3_75%)]"
              >
                <Image
                  src={look.image}
                  alt=""
                  width={look.w}
                  height={look.h}
                  sizes="340px"
                  className="absolute left-1/2 top-[6%] h-[150%] w-auto max-w-none -translate-x-1/2"
                />
              </Link>
              <Link href={`/product/${product.slug}`} className="flex items-center justify-between gap-3 rounded-[18px] bg-bone px-3.5 py-3 transition-colors hover:bg-sand">
                <span>
                  <span className="block text-[0.95rem] font-medium">{product.name}</span>
                  <span className="block text-[0.8rem] capitalize text-muted">{product.category}</span>
                </span>
                <span className="whitespace-nowrap tabular-nums">{formatPrice(product.price)}</span>
              </Link>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={addLook}
          disabled={!product || product.inStock === false}
          className="mt-3 flex h-14 items-center justify-between rounded-full bg-ink px-6 text-white transition-transform active:scale-[0.98]"
        >
          {product?.inStock === false ? "Sold out" : added === active ? "Added to bag" : "Add to bag"} <span aria-hidden="true">{added === active ? "✓" : "→"}</span>
        </button>
      </aside>
    </div>
  );
}
