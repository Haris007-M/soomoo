"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type Detail = { x: number; y: number; name: string; note: string };

// x and y are where each detail sits on the photo, in percent. They belong to the Camel Sherpa Collar Jacket photos.
const COLLAR = { name: "Sherpa collar", note: "Cream, on camel" };
const POCKETS = { name: "Flap chest pockets", note: "Two, with a button each" };
const HEM = { name: "Ribbed hem", note: "Matching ribbed cuffs" };
const VIEWS: { name: string; details: Detail[] }[] = [
  { name: "Front", details: [{ x: 57.6, y: 19.4, ...COLLAR }, { x: 60.2, y: 30.6, ...POCKETS }, { x: 60, y: 48.7, ...HEM }] },
  { name: "Left side", details: [{ x: 55, y: 20.4, ...COLLAR }, { x: 54, y: 30.6, ...POCKETS }, { x: 52, y: 48.9, ...HEM }] },
  { name: "Back", details: [{ x: 56.5, y: 18.3, ...COLLAR }, { x: 58, y: 25.6, name: "Back yoke", note: "Stitched across the shoulders" }, { x: 58, y: 48, ...HEM }] },
  { name: "Right side", details: [{ x: 48, y: 21.8, ...COLLAR }, { x: 47.4, y: 30.6, ...POCKETS }, { x: 51, y: 48.9, ...HEM }] },
];
// Height of each label beside the photo, in percent (large screens).
const LABEL_Y = [13, 30.6, 47.2];

/** Photo with labelled dots. `photos` are front, left side, back, right side. Choosing a dot zooms in on it. */
export default function JacketViewer({ photos, name, children }: { photos: string[]; name: string; children: React.ReactNode }) {
  const [view, setView] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const from = useRef<number | null>(null);

  const show = (i: number) => {
    setView((i + photos.length) % photos.length);
    setOpen(null);
  };
  const { details, name: viewName } = VIEWS[view];
  const detail = open === null ? null : details[open];
  const arrow = "glass absolute top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full lg:hidden";

  return (
    <div className="reveal lg:relative lg:h-[clamp(480px,min(82svh,55vw),740px)] lg:overflow-hidden lg:rounded-[2rem] lg:bg-[#ebeae8]">
      <div className="lg:absolute lg:left-11 lg:top-11 lg:z-10 lg:w-[25%]">{children}</div>

      <div
        className="relative mt-6 h-[min(118vw,560px)] touch-pan-y select-none overflow-hidden rounded-[2rem] bg-[#ebeae8] lg:absolute lg:inset-0 lg:mt-0 lg:h-auto lg:rounded-none"
        onPointerDown={(e) => {
          from.current = e.isPrimary ? e.clientX : null;
        }}
        onPointerCancel={() => {
          from.current = null;
        }}
        onPointerUp={(e) => {
          const moved = from.current === null ? 0 : e.clientX - from.current;
          from.current = null;
          if (Math.abs(moved) > 40) show(view + (moved < 0 ? 1 : -1));
        }}
      >
        <div className="absolute -top-[3.5%] left-1/2 aspect-[2/3] h-[182%] -translate-x-1/2 lg:-translate-x-[47%]">
          <div className="absolute inset-0 [mask-image:linear-gradient(90deg,transparent,#000_16%,#000_84%,transparent)]">
            <div
              className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
              style={detail ? { transform: `translate(${detail.x * -0.4}%, ${detail.y * -0.4}%) scale(1.4)`, transformOrigin: "0 0" } : { transformOrigin: "0 0" }}
            >
              {photos.map((src, i) => (
                <Image
                  key={src}
                  src={src}
                  alt={i === view ? `${name}, ${VIEWS[i].name.toLowerCase()}` : ""}
                  fill
                  draggable={false}
                  sizes="(min-width: 1024px) 1260px, 1000px"
                  className={`object-cover transition-opacity duration-500 ${i === view ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
          </div>

          <svg viewBox="0 0 100 150" fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full max-lg:hidden">
            {details.map((d, i) => (
              <path
                key={i}
                d={`M${d.x} ${d.y * 1.5}L76 ${LABEL_Y[i] * 1.5}H82.5`}
                stroke="#141414"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
                className={`transition-opacity duration-300 ${open === null || open === i ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </svg>

          {details.map((d, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              aria-pressed={open === i}
              aria-label={`${d.name}. ${d.note}`}
              style={{ left: `${d.x}%`, top: `${d.y}%` }}
              className={`group absolute z-10 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition-opacity duration-300 ${
                open === null || open === i ? "" : "pointer-events-none opacity-0"
              }`}
            >
              <span className={`h-[22px] w-[22px] rounded-full border-[5px] border-ink transition-transform duration-300 group-hover:scale-125 ${open === i ? "scale-125 bg-[#b58e5f]" : "bg-white"}`} />
            </button>
          ))}

          {details.map((d, i) => (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => setOpen(open === i ? null : i)}
              style={{ top: `${LABEL_Y[i]}%` }}
              className={`absolute left-[84%] z-10 -translate-y-[1.05rem] whitespace-nowrap text-left transition-opacity duration-300 max-lg:hidden ${
                open === null || open === i ? "opacity-100" : "opacity-30"
              }`}
            >
              <span className="block font-serif text-[clamp(1.5rem,2.15vw,1.9rem)] leading-[1.05] tracking-[-0.02em]">{d.name}</span>
              <span className="mt-1 block text-[0.85rem] text-muted">{d.note}</span>
            </button>
          ))}
        </div>

        <button type="button" onClick={() => show(view - 1)} aria-label="Previous side" className={`${arrow} left-3`}>
          ←
        </button>
        <button type="button" onClick={() => show(view + 1)} aria-label="Next side" className={`${arrow} right-3`}>
          →
        </button>
        <p aria-live="polite" className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-[0.85rem] shadow-[0_6px_18px_rgba(0,0,0,.15)] lg:sr-only">
          {detail ? `${detail.name} · ${detail.note}` : viewName}
        </p>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2 sm:flex lg:absolute lg:bottom-9 lg:left-11 lg:z-10 lg:mt-0 lg:flex lg:gap-2.5">
        {photos.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => show(i)}
            aria-label={`Show the ${VIEWS[i].name.toLowerCase()}`}
            aria-pressed={i === view}
            className={`relative aspect-[5/7] overflow-hidden rounded-2xl bg-white shadow-[0_6px_18px_rgba(0,0,0,.1)] transition-[outline-color] sm:w-[88px] lg:w-[clamp(54px,5.6vw,78px)] ${
              i === view ? "outline-2 outline-offset-[3px] outline-ink" : ""
            }`}
          >
            <Image src={src} alt="" fill draggable={false} sizes="(min-width: 1024px) 80px, 24vw" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
