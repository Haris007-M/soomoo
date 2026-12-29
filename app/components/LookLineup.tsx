"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type LineupItem = { slug: string; name: string; price: string; image: string };

// "Try the look" row: the chosen look is wide and sharp, the rest stay narrow and faded.
// Hover only un-fades (no layout change), so the row never jumps under the cursor.
export default function LookLineup({
  items,
  start = 2,
  autoplay = false,
  className = "h-[62svh] min-h-[420px]",
  preload = false,
}: {
  items: LineupItem[];
  start?: number;
  autoplay?: boolean;
  className?: string;
  preload?: boolean;
}) {
  const [active, setActive] = useState(start);
  const [paused, setPaused] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = items[active];

  useEffect(() => {
    if (!autoplay || paused) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % items.length), 4000);
    return () => window.clearInterval(id);
  }, [autoplay, paused, items.length]);

  // On phones the row scrolls: keep the chosen look centred.
  useEffect(() => {
    const rail = railRef.current;
    const el = itemRefs.current[active];
    if (!rail || !el || rail.scrollWidth <= rail.clientWidth + 1) return;
    rail.scrollTo({ left: el.offsetLeft - rail.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div
        ref={railRef}
        className={`flex gap-2 overflow-x-auto [scrollbar-width:none] md:gap-3 md:overflow-visible ${className}`}
      >
        {items.map((it, i) => {
          const on = i === active;
          return (
            <button
              key={it.slug + i}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={on}
              aria-label={`${it.name}, ${it.price}`}
              className={`relative h-full w-[62vw] shrink-0 overflow-hidden rounded-[1.75rem] bg-sand transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)] md:w-auto md:min-w-0 md:shrink ${
                on
                  ? "md:flex-[3]"
                  : "opacity-45 grayscale-[70%] hover:opacity-90 hover:grayscale-0 md:flex-1"
              }`}
            >
              <Image
                src={it.image}
                alt={it.name}
                fill
                preload={preload && i === start}
                sizes="(min-width: 768px) 40vw, 62vw"
                className={`origin-top object-cover object-top transition-transform duration-700 ${on ? "scale-100" : "scale-110"}`}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div key={item.slug} className="animate-[fadeUp_.45s_ease-out]">
          <p className="font-serif text-3xl leading-none md:text-4xl">{item.name}</p>
          <p className="mt-1 text-sm text-muted">{item.price}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5" aria-hidden="true">
            {items.map((it, i) => (
              <span
                key={it.slug + i}
                className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-ink" : "w-1.5 bg-ink/20"}`}
              />
            ))}
          </div>
          <Link
            href={`/product/${item.slug}`}
            className="flex h-12 items-center gap-3 rounded-full bg-ink px-6 text-white"
          >
            Shop this look <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
