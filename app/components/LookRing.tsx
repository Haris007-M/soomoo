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
// The lineup runs one way: first look to last look, then it stops (no looping).
const clamp = (n: number) => Math.max(0, Math.min(N - 1, n));

// "Try the Look": models stand on a 3D ring. Drag, scroll, tap or use arrows to spin;
// the look at the front is sharp and shoppable, the rest shrink, blur and fade behind.
export default function LookRing({ products: catalogue }: { products: Product[] }) {
  const [active, setActive] = useState(0);
  const [added, setAdded] = useState(-1);
  const stageRef = useRef<HTMLDivElement>(null);
  const modelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = useRef({ rot: 0, target: 0, dragging: false, moved: false, startX: 0, startRot: 0, vx: 0, lastX: 0, lastT: 0, lastInput: 0, hover: false });

  const nudge = (by: number) => {
    const st = s.current;
    st.target = clamp(Math.round(st.target) + by);
    st.lastInput = performance.now();
  };
  const bringToFront = (i: number) => {
    const st = s.current;
    st.target = clamp(i);
    st.lastInput = performance.now();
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
      if (!st.dragging) st.rot += (st.target - st.rot) * (reduce ? 1 : 1 - Math.pow(0.9, dt / 16.7));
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

    // Scroll over the stage spins the ring, then snaps to a look. Every scroll gesture
    // moves at least one look, so a single mouse-wheel notch always turns it.
    let wheelTimer = 0;
    let wheelStart: number | null = null;
    let lastWheel = 0;
    const onWheel = (e: WheelEvent) => {
      let d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (e.deltaMode === 1) d *= 40; // Firefox reports lines, not pixels
      // On the last look (scrolling on) or the first look (scrolling back), a fresh scroll moves the page
      // instead. A short pause is needed first, so the tail of a spin that just ended is not mistaken for it.
      const atEnd = (d > 0 && st.target >= N - 1 - 0.001) || (d < 0 && st.target <= 0.001);
      if (atEnd && wheelStart === null && performance.now() - lastWheel > 300) return;
      e.preventDefault();
      lastWheel = performance.now();
      if (wheelStart === null) wheelStart = Math.round(st.target);
      st.target = clamp(st.target + Math.max(-1, Math.min(1, d / 260)));
      st.lastInput = performance.now();
      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        const moved = st.target - (wheelStart ?? 0);
        const steps = Math.abs(moved) < 0.02 ? 0 : Math.sign(moved) * Math.max(1, Math.round(Math.abs(moved)));
        st.target = clamp((wheelStart ?? 0) + steps);
        wheelStart = null;
      }, 140);
    };
    stage.addEventListener("wheel", onWheel, { passive: false });

    // Gentle auto-turn when nobody is touching it.
    const auto = reduce
      ? 0
      : window.setInterval(() => {
          if (!st.hover && !st.dragging && performance.now() - st.lastInput > 5000) {
            st.target = clamp(Math.round(st.target) + 1); // stays on the last look
          }
        }, 3800);

    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener("wheel", onWheel);
      window.clearTimeout(wheelTimer);
      window.clearInterval(auto);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-no-drag]")) return;
    const st = s.current;
    st.dragging = true;
    st.moved = false;
    st.startX = st.lastX = e.clientX;
    st.startRot = st.rot;
    st.lastT = performance.now();
    st.vx = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = s.current;
    if (!st.dragging) return;
    const dx = e.clientX - st.startX;
    if (Math.abs(dx) > 4) st.moved = true;
    const now = performance.now();
    st.vx = (e.clientX - st.lastX) / Math.max(now - st.lastT, 1);
    st.lastX = e.clientX;
    st.lastT = now;
    st.rot = st.target = clamp(st.startRot - dx / (e.currentTarget.clientWidth * 0.22));
  };
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = s.current;
    if (!st.dragging) return;
    st.dragging = false;
    st.target = clamp(Math.round(st.rot - st.vx * 2.2));
    st.lastInput = performance.now();
    // A tap (no drag) on a model brings it to the front.
    if (!st.moved) {
      const hit = modelRefs.current.findIndex((m) => m?.contains(document.elementFromPoint(e.clientX, e.clientY)));
      if (hit !== -1) bringToFront(hit);
    }
  };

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
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={() => (s.current.hover = true)}
        onPointerLeave={() => (s.current.hover = false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") nudge(-1);
          if (e.key === "ArrowRight") nudge(1);
        }}
        className="relative h-[clamp(440px,62svh,620px)] cursor-grab touch-pan-y select-none overflow-hidden rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_45%,#ffffff,#f3f1ec_72%)] outline-none focus-visible:ring-2 focus-visible:ring-ink active:cursor-grabbing"
      >
        <span className="glass absolute left-1/2 top-4 z-[200] hidden -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs text-muted md:block">
          Drag or scroll to spin
        </span>

        {LOOKS.map((l, i) => (
          <button
            key={l.name}
            ref={(el) => {
              modelRefs.current[i] = el;
            }}
            type="button"
            tabIndex={-1}
            aria-label={l.name}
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
              className="pointer-events-none block h-full w-auto"
            />
          </button>
        ))}

        <div className="absolute inset-x-6 bottom-4 z-[200] flex items-center justify-between gap-3 text-sm" data-no-drag>
          <div className="flex gap-2">
            <button type="button" onClick={() => nudge(-1)} aria-label="Previous look" className="glass grid h-11 w-11 place-items-center rounded-full">
              ←
            </button>
            <button type="button" onClick={() => nudge(1)} aria-label="Next look" className="glass grid h-11 w-11 place-items-center rounded-full">
              →
            </button>
          </div>
          <div className="flex gap-1.5" aria-hidden="true">
            {LOOKS.map((l, i) => (
              <span key={l.name} className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-ink" : "w-1.5 bg-ink/20"}`} />
            ))}
          </div>
          <span className="tabular-nums">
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
