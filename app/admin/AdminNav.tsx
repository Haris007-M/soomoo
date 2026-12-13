"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

const ICONS: Record<string, React.ReactNode> = {
  dashboard: (
    <>
      <rect x="3" y="3" width="6" height="6" rx="1.6" />
      <rect x="11" y="3" width="6" height="6" rx="1.6" />
      <rect x="3" y="11" width="6" height="6" rx="1.6" />
      <rect x="11" y="11" width="6" height="6" rx="1.6" />
    </>
  ),
  orders: <path d="M5 7h10l-1 10H6L5 7Zm2.5 0V6a2.5 2.5 0 0 1 5 0v1" />,
  customers: (
    <>
      <circle cx="8" cy="7" r="3" />
      <path d="M2.5 16c.5-3 3-4.5 5.5-4.5s5 1.5 5.5 4.5M13.5 4.5a2.6 2.6 0 0 1 0 5M15.5 11.8c1.4.6 2.3 2 2.5 4" />
    </>
  ),
  products: <path d="M3 6.5 10 3l7 3.5v7L10 17l-7-3.5v-7Zm0 0L10 10l7-3.5M10 10v7" />,
  coupons: <path d="M3 6.5h14v2.2a1.8 1.8 0 0 0 0 3.6v2.2H3v-2.2a1.8 1.8 0 0 0 0-3.6V6.5ZM8.5 7v6" />,
  announcements: <path d="M3 8.5v3l9 4V4.5l-9 4Zm9-2h2.5a2 2 0 0 1 0 5H12M5.5 12l.8 3.5" />,
  banners: (
    <>
      <rect x="3" y="4" width="14" height="12" rx="2" />
      <path d="m3 13 4-3.5 3 2.5 3-3 4 3.5" />
      <circle cx="13.5" cy="8" r="1" />
    </>
  ),
  settings: (
    <>
      <path d="M3 6h6M13 6h4M3 14h2M9 14h8M3 10h10M17 10h0" />
      <circle cx="11" cy="6" r="1.8" />
      <circle cx="7" cy="14" r="1.8" />
      <circle cx="15" cy="10" r="1.8" />
    </>
  ),
};

const LINKS = [
  { href: "/admin", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/orders", label: "Orders", icon: "orders" },
  { href: "/admin/customers", label: "Customers", icon: "customers" },
  { href: "/admin/products", label: "Products", icon: "products" },
  { href: "/admin/coupons", label: "Coupons", icon: "coupons" },
  { href: "/admin/announcements", label: "Announcements", icon: "announcements" },
  { href: "/admin/banners", label: "Banners", icon: "banners" },
  { href: "/admin/settings", label: "Settings", icon: "settings" },
];

const isOn = (path: string, href: string) => (href === "/admin" ? path === "/admin" : path.startsWith(href));

// The active link is marked by a liquid glass drop. Three white blobs run through a "gooey" filter: the front one
// jumps to the new link fast, the others trail behind, so the drop stretches, pinches and settles.
export default function AdminNav() {
  const path = usePathname();
  const nav = useRef<HTMLElement>(null);
  const head = useRef<HTMLSpanElement>(null);
  const mid = useRef<HTMLSpanElement>(null);
  const tail = useRef<HTMLSpanElement>(null);
  const links = useRef<Map<string, HTMLAnchorElement>>(new Map());

  const place = (href: string | null, animate: boolean) => {
    const blobs = [head.current, mid.current, tail.current];
    const el = href ? links.current.get(href) : undefined;
    if (blobs.some((b) => !b)) return;
    if (!el) {
      blobs.forEach((b) => (b!.style.opacity = "0"));
      return;
    }
    const apply = (b: HTMLSpanElement) => {
      b.style.opacity = "1";
      b.style.width = `${el.offsetWidth}px`;
      b.style.height = `${el.offsetHeight}px`;
      b.style.transform = `translate(${el.offsetLeft}px, ${el.offsetTop}px)`;
    };
    if (!animate) {
      blobs.forEach((b) => (b!.style.transition = "none"));
      blobs.forEach((b) => apply(b!));
      void blobs[0]!.offsetWidth; // flush, so the jump is not animated
      blobs.forEach((b) => (b!.style.transition = ""));
    } else {
      blobs.forEach((b) => apply(b!));
    }
  };

  const active = LINKS.find((l) => isOn(path, l.href))?.href ?? null;

  // Settle in place on first paint and whenever the layout changes size; animate when the page changes.
  useLayoutEffect(() => {
    place(active, false);
    const n = nav.current;
    if (!n) return;
    const ro = new ResizeObserver(() => place(active, false));
    ro.observe(n);
    return () => ro.disconnect();
  }, [active]);

  return (
    <nav ref={nav} aria-label="Admin" className="relative flex gap-1 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0 [scrollbar-width:none]">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <filter id="admin-goo" x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
          </filter>
        </defs>
      </svg>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [filter:drop-shadow(0_6px_14px_rgba(20,20,20,0.16))]">
        <div className="absolute inset-0 [filter:url(#admin-goo)]">
          <span ref={head} className="drop drop-head absolute left-0 top-0 rounded-2xl bg-white opacity-0" />
          <span ref={mid} className="drop drop-mid absolute left-0 top-0 rounded-2xl bg-white opacity-0" />
          <span ref={tail} className="drop drop-tail absolute left-0 top-0 rounded-2xl bg-white opacity-0" />
        </div>
      </div>

      {LINKS.map((l) => {
        const on = l.href === active;
        return (
          <Link
            key={l.href}
            href={l.href}
            ref={(el) => {
              if (el) links.current.set(l.href, el);
              else links.current.delete(l.href);
            }}
            onClick={() => place(l.href, true)}
            aria-current={on ? "page" : undefined}
            className={`relative z-10 flex h-11 shrink-0 items-center gap-3 whitespace-nowrap rounded-2xl px-3.5 text-[0.92rem] transition-colors duration-300 ${on ? "font-medium text-ink" : "text-ink/60 hover:text-ink"}`}
          >
            <svg viewBox="0 0 20 20" className="h-[1.15rem] w-[1.15rem] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {ICONS[l.icon]}
            </svg>
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
