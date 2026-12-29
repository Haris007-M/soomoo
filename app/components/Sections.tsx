import Image from "next/image";
import Link from "next/link";
import type { Look } from "../lib/looks";
import BannerVideo from "./BannerVideo";

// Shared building blocks for the home page and inner pages.

export function SectionHead({ title, href, link, children }: { title: string; href?: string; link?: string; children?: React.ReactNode }) {
  return (
    <div className="reveal mb-6 flex flex-wrap items-end justify-between gap-5">
      <h2 className="font-serif text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[0.92] tracking-[-0.02em]">{title}</h2>
      {href && (
        <Link href={href} className="whitespace-nowrap border-b border-current pb-0.5 text-sm">
          {link}
        </Link>
      )}
      {children}
    </div>
  );
}

// Big banner with a two-line serif title and a white button: one photo (src), a looping film (clip),
// or cut-out models standing in a row (looks) in front of an optional photo (src).
export function Banner({
  href,
  src,
  looks,
  clip,
  alt,
  line1,
  line2,
  cta,
  position = "50% 35%",
  sizes = "(min-width: 1400px) 1300px, 100vw",
}: {
  href: string;
  src?: string;
  looks?: Look[];
  clip?: string;
  alt: string;
  line1: string;
  line2: string;
  cta: string;
  position?: string;
  sizes?: string;
}) {
  return (
    <div
      className={`reveal relative w-full overflow-hidden rounded-[2rem] bg-[#cfd3d4] ${
        clip ? "h-[clamp(560px,80svh,720px)] md:aspect-[21/9] md:h-auto md:min-h-[420px]" : "h-[clamp(420px,70svh,720px)]"
      }`}
    >
      {clip && <BannerVideo clip={clip} alt={alt} />}
      {src && <Image src={src} alt={looks ? "" : alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: position }} />}
      {looks && (
        <div role="img" aria-label={alt} className="absolute inset-x-0 top-[7%] flex h-[125%] justify-center gap-[clamp(0px,3vw,56px)] bg-transparent">
          {looks.map((l, i) => (
            <Image
              key={l.image}
              src={l.image}
              alt=""
              width={l.w}
              height={l.h}
              sizes="320px"
              className={`stand-up h-full w-auto max-w-none ${i > 0 ? "max-md:hidden" : ""}`}
              style={{ "--from": `${14 + i * 12}%` } as React.CSSProperties}
            />
          ))}
        </div>
      )}
      <Link href={href} aria-label={`${line1} ${line2} ${cta}`} className="absolute inset-0 z-10 bg-[linear-gradient(0deg,rgba(0,0,0,.5),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-x-[clamp(20px,4vw,56px)] bottom-[clamp(20px,4vw,52px)] z-10 flex flex-wrap items-end justify-between gap-5 text-white">
        <h2 className="font-serif text-[clamp(3rem,7vw,6.6rem)] leading-[0.88] tracking-[-0.02em]">
          {line1}
          <br />
          <em>{line2}</em>
        </h2>
        <span className="inline-flex h-[52px] items-center gap-3 rounded-full bg-white px-[26px] text-[0.95rem] text-ink">
          {cta} <span aria-hidden="true">→</span>
        </span>
      </div>
    </div>
  );
}

// Rounded photo tile used in grids and mosaics.
export function PhotoTile({ src, alt = "", sizes, className = "", children }: { src: string; alt?: string; sizes: string; className?: string; children?: React.ReactNode }) {
  return (
    <div data-tilt className={`group relative overflow-hidden rounded-[1.75rem] bg-sand ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="drift origin-top object-cover object-top transition-transform duration-[800ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.035]" />
      {children}
    </div>
  );
}
