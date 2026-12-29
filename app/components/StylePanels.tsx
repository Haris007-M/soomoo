"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type StylePanel = { label: string; href: string; src: string };

// "Shop by style": tall photos side by side, one open wide. Pointing at a panel (or tabbing to it) opens it.
// On touch the first tap opens it and the second follows the link; on phones the row also swipes sideways.
export default function StylePanels({ items, start = 0 }: { items: StylePanel[]; start?: number }) {
  const [active, setActive] = useState(start);
  const row = useRef<HTMLDivElement>(null);

  // Phones: begin with the open panel fully in view.
  useEffect(() => {
    const el = row.current;
    if (el && el.scrollWidth > el.clientWidth) el.scrollLeft = Math.max(0, (el.children[start] as HTMLElement).offsetLeft - 32);
  }, [start]);

  const open = (i: number) => {
    setActive(i);
    // Phones: keep the opened panel in view. The panels before it are all closed, so its place is known already.
    const el = row.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const closed = el.children[i === active ? (i ? 0 : 1) : i] as HTMLElement;
    el.scrollTo({ left: Math.max(0, i * (closed.offsetWidth + 8) - 32), behavior: "smooth" });
  };

  return (
    <div ref={row} className="reveal relative -mx-4 flex h-[clamp(420px,66svh,520px)] gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:h-[clamp(480px,74svh,690px)] md:gap-3 md:overflow-visible md:px-0">
      {items.map((p, i) => {
        const on = i === active;
        const [first, ...rest] = p.label.split(" ");
        return (
          <Link
            key={p.label}
            href={p.href}
            aria-label={`Shop ${p.label}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            onFocus={(e) => e.currentTarget.matches(":focus-visible") && open(i)}
            onClick={(e) => {
              if (on || e.detail === 0) return; // detail 0: keyboard or screen reader, follow the link
              e.preventDefault();
              open(i);
            }}
            className={`relative shrink-0 overflow-hidden rounded-[1.75rem] bg-sand text-white transition-[width,flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none md:w-0 md:shrink md:basis-0 ${
              on ? "w-[70vw] md:grow-[5.4]" : "w-[84px] md:grow"
            }`}
          >
            <Image src={p.src} alt="" fill draggable={false} sizes="(min-width: 768px) 720px, 520px" className="object-cover object-top" />
            <span className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.62),transparent_48%)]" />
            <span
              className={`absolute bottom-7 left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap font-serif text-[clamp(2rem,3.3vw,2.9rem)] leading-none tracking-[-0.02em] transition-opacity [writing-mode:vertical-rl] ${
                on ? "opacity-0 duration-150" : "opacity-100 delay-200 duration-500"
              }`}
            >
              {p.label}
            </span>
            <span
              className={`absolute inset-x-5 bottom-5 flex flex-col items-start gap-4 transition-opacity md:inset-x-8 md:bottom-7 lg:flex-row lg:items-end lg:justify-between ${
                on ? "opacity-100 delay-200 duration-500" : "opacity-0 duration-150"
              }`}
            >
              <span className="whitespace-nowrap font-serif text-[clamp(3.4rem,8vw,7rem)] leading-[0.9] tracking-[-0.02em]">
                {first}
                {rest.length > 0 && (
                  <>
                    <br />
                    <em>{rest.join(" ")}</em>
                  </>
                )}
              </span>
              <span className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 text-[0.92rem] text-ink">
                Shop {first.toLowerCase()} <span aria-hidden="true">→</span>
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
