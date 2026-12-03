"use client";

import { useRef } from "react";

// Horizontal snap scroller with previous/next buttons and arrow keys.
export default function Rail({ title, children }: { title: string; children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const by = (d: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-5">
        <h2 className="font-serif text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.92] tracking-[-0.02em]">{title}</h2>
        <div className="flex gap-2">
          <button type="button" onClick={() => by(-1)} aria-label="Previous" className="glass grid h-11 w-11 place-items-center rounded-full">
            ←
          </button>
          <button type="button" onClick={() => by(1)} aria-label="Next" className="glass grid h-11 w-11 place-items-center rounded-full">
            →
          </button>
        </div>
      </div>
      <div
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") by(-1);
          if (e.key === "ArrowRight") by(1);
        }}
        className="grid snap-x snap-mandatory auto-cols-[72%] grid-flow-col gap-3 overflow-x-auto pb-1 outline-none [scrollbar-width:none] sm:auto-cols-[calc((100%-12px)/2.3)] lg:auto-cols-[calc((100%-36px)/4)] [&::-webkit-scrollbar]:hidden [&>*]:snap-start"
      >
        {children}
      </div>
    </>
  );
}
