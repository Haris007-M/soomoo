import Image from "next/image";
import Link from "next/link";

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

// Big photo banner with a two-line serif title and a white button.
export function Banner({
  href,
  src,
  alt,
  line1,
  line2,
  cta,
  position = "50% 35%",
  sizes = "(min-width: 1400px) 1300px, 100vw",
}: {
  href: string;
  src: string;
  alt: string;
  line1: string;
  line2: string;
  cta: string;
  position?: string;
  sizes?: string;
}) {
  return (
    <Link href={href} className="reveal relative block h-[clamp(420px,70svh,720px)] overflow-hidden rounded-[2rem] bg-[#cfd3d4]">
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.5),transparent_55%)]" />
      <div className="absolute inset-x-[clamp(20px,4vw,56px)] bottom-[clamp(20px,4vw,52px)] z-10 flex flex-wrap items-end justify-between gap-5 text-white">
        <h2 className="font-serif text-[clamp(3rem,7vw,6.6rem)] leading-[0.88] tracking-[-0.02em]">
          {line1}
          <br />
          <em>{line2}</em>
        </h2>
        <span className="inline-flex h-[52px] items-center gap-3 rounded-full bg-white px-[26px] text-[0.95rem] text-ink">
          {cta} <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}

// Rounded photo tile used in grids and mosaics.
export function PhotoTile({ src, alt = "", sizes, className = "", children }: { src: string; alt?: string; sizes: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={`group relative overflow-hidden rounded-[1.75rem] bg-sand ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-[800ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.035]" />
      {children}
    </div>
  );
}
