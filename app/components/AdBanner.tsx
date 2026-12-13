import Image from "next/image";
import Link from "next/link";
import { getBanners, type Banner } from "../lib/catalog";

// A promo banner managed from the admin (Banners page). Shows nothing when no live banner
// is set for the slot, so the page looks the same until you add one.
export default async function AdBanner({ placement, className = "" }: { placement: Banner["placement"]; className?: string }) {
  const banner = (await getBanners()).find((b) => b.placement === placement);
  if (!banner) return null;

  const inner = (
    <div className="relative aspect-[16/7] overflow-hidden rounded-[1.75rem] bg-sand md:aspect-[21/7]">
      <Image src={banner.image_url} alt={banner.title ?? "soomoo offer"} fill sizes="(min-width: 1400px) 1336px, 100vw" className="object-cover" />
      {banner.title && (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,.4),transparent_55%)]" />
          <span className="absolute bottom-4 left-5 z-10 max-w-[80%] font-serif text-[clamp(1.6rem,4vw,3.2rem)] leading-none text-white md:bottom-6 md:left-8">{banner.title}</span>
        </>
      )}
    </div>
  );

  const isInternal = banner.link_url?.startsWith("/");
  return (
    <section className={`mx-auto w-full max-w-[1400px] px-4 md:px-8 ${className}`} aria-label="Offer">
      {banner.link_url ? (
        isInternal ? (
          <Link href={banner.link_url}>{inner}</Link>
        ) : (
          <a href={banner.link_url} target="_blank" rel="noopener noreferrer">
            {inner}
          </a>
        )
      ) : (
        inner
      )}
    </section>
  );
}
