"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND } from "../lib/brand";
import Logo from "./Logo";
import { countOf, useCart } from "../lib/cart";

type SubLink = { label: string; href: string; note: string };
type NavItem = { label: string; href: string; menu?: SubLink[] };

const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Shop",
    href: "/shop",
    menu: [
      { label: "Shop all", href: "/shop", note: "Every piece" },
      { label: "Coats", href: "/shop/coats", note: "Long, tailored, warm" },
      { label: "Jackets", href: "/shop/jackets", note: "Puffers, bombers, leather" },
      { label: "Hoodies", href: "/shop/hoodies", note: "Heavyweight everyday" },
    ],
  },
  { label: "Lookbook", href: "/lookbook" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// The mobile menu also lists the blog (the desktop pill is unchanged).
const MOBILE_NAV: NavItem[] = [...NAV.slice(0, 3), { label: "Blog", href: "/blog" }, ...NAV.slice(3)];

const indexFor = (path: string) => {
  if (path.startsWith("/shop") || path.startsWith("/product")) return 1;
  const i = NAV.findIndex((n) => n.href !== "/" && path.startsWith(n.href));
  return i === -1 ? (path === "/" ? 0 : -1) : i;
};

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`h-3 w-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4 7h12l-1 10H5L4 7Z" strokeLinejoin="round" />
      <path d="M7.5 7V5.5a2.5 2.5 0 0 1 5 0V7" />
    </svg>
  );
}

// `slugs` are the products on sale now. Saved items whose product has left the shop are not shown in the bag,
// so they are not counted here either.
export default function Navbar({ slugs }: { slugs: string[] }) {
  const pathname = usePathname();
  const selected = indexFor(pathname);
  const bagCount = countOf(useCart().filter((i) => slugs.includes(i.slug)));
  const [hovered, setHovered] = useState<number | null>(null);
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<number | null>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const navRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLSpanElement>(null);
  const inkTextRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  // Spring state for the drip's two edges.
  const drip = useRef({ l: 0, r: 0, vl: 0, vr: 0, tl: 0, tr: 0, raf: 0, placed: false });

  const target = hovered ?? (openMenu !== null ? openMenu : selected);

  const paint = useCallback(() => {
    const d = drip.current;
    const blobEl = blobRef.current;
    const textEl = inkTextRef.current;
    const track = trackRef.current;
    if (!blobEl || !textEl || !track) return;
    const w = Math.max(d.r - d.l, 0);
    const restW = Math.max(d.tr - d.tl, 1);
    // Squash vertically while stretched, like a drop being pulled.
    const stretch = Math.max(w / restW - 1, 0);
    const H = track.offsetHeight;
    const h = H * Math.max(1 - stretch * 0.18, 0.72);
    const top = (H - h) / 2;
    blobEl.style.transform = `translate(${d.l}px, ${top}px)`;
    blobEl.style.width = `${w}px`;
    blobEl.style.height = `${h}px`;
    textEl.style.clipPath = `inset(${top}px ${track.offsetWidth - d.r}px ${top}px ${d.l}px round 999px)`;
  }, []);

  // Move the drip to the target link: the leading edge springs ahead, the trailing edge follows.
  const moveTo = useCallback(() => {
    const d = drip.current;
    const el = target >= 0 ? itemRefs.current[target] : null;
    if (!el) {
      // No active link (e.g. on the bag page): shrink the drip away.
      const mid = (d.l + d.r) / 2;
      d.tl = d.tr = mid;
      d.l = d.r = mid;
      paint();
      d.placed = true;
      return;
    }
    d.tl = el.offsetLeft;
    d.tr = el.offsetLeft + el.offsetWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!d.placed || reduce) {
      d.l = d.tl;
      d.r = d.tr;
      d.vl = d.vr = 0;
      d.placed = true;
      paint();
      return;
    }
    const goingRight = d.tl > d.l;
    const fast = { k: 380, c: 22 };
    const slow = { k: 120, c: 20 };
    const L = goingRight ? slow : fast;
    const R = goingRight ? fast : slow;
    cancelAnimationFrame(d.raf);
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      d.vl += (L.k * (d.tl - d.l) - L.c * d.vl) * dt;
      d.vr += (R.k * (d.tr - d.r) - R.c * d.vr) * dt;
      d.l += d.vl * dt;
      d.r += d.vr * dt;
      paint();
      const settled =
        Math.abs(d.tl - d.l) < 0.3 && Math.abs(d.tr - d.r) < 0.3 && Math.abs(d.vl) < 2 && Math.abs(d.vr) < 2;
      if (settled) {
        d.l = d.tl;
        d.r = d.tr;
        paint();
      } else {
        d.raf = requestAnimationFrame(step);
      }
    };
    d.raf = requestAnimationFrame(step);
  }, [target, paint]);

  useLayoutEffect(() => {
    moveTo();
  }, [moveTo]);

  const moveToRef = useRef(moveTo);
  useEffect(() => {
    moveToRef.current = moveTo;
  }, [moveTo]);

  // Re-place (without animation) only when the pill really changes size, e.g. fonts loading.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const d = drip.current;
    let width = track.offsetWidth;
    const ro = new ResizeObserver(() => {
      if (track.offsetWidth === width) return;
      width = track.offsetWidth;
      d.placed = false;
      moveToRef.current();
    });
    ro.observe(track);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(d.raf);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape + click-outside close the dropdown and mobile menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  // Lock page scroll behind the mobile menu.
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  // Dragging a finger or cursor across the pill moves the drip with it.
  const onTrackPointerMove = (e: React.PointerEvent) => {
    const i = itemRefs.current.findIndex((el) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return e.clientX >= r.left && e.clientX <= r.right;
    });
    if (i !== -1 && i !== hovered) setHovered(i);
  };

  const onNavLeave = () => {
    setHovered(null);
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 180);
  };

  const choose = () => {
    setOpenMenu(null);
    setHovered(null);
  };

  // Close menus after navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  const labelCls = "flex h-10 items-center gap-1.5 rounded-full px-4 text-[0.9rem] font-medium";


  return (
    <header className="fixed inset-x-0 top-[var(--bar-h,0px)] z-50 px-4 pt-4 md:px-8 md:pt-5">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between">
        <Link
          href="/"
          onClick={choose}
          className={`rounded-full px-4 py-2.5 transition-all duration-500 ${
            scrolled ? "glass" : "border border-transparent"
          }`}
          aria-label={`${BRAND.name} home`}
        >
          <Logo />
        </Link>

        {/* Desktop: glass pill */}
        <div
          ref={navRef}
          onPointerEnter={cancelClose}
          onPointerLeave={onNavLeave}
          className="glass relative hidden items-center gap-1 rounded-full p-1.5 lg:flex"
        >
          <nav aria-label="Main">
            <ul ref={trackRef} onPointerMove={onTrackPointerMove} className="relative flex items-center">
              {/* The drip: an ink pill whose edges spring separately, so it stretches between links */}
              <li aria-hidden="true" className="pointer-events-none absolute inset-0">
                <span ref={blobRef} className="absolute left-0 top-0 h-10 w-0 rounded-full bg-ink" />
              </li>

              {NAV.map((item, i) => {
                const textCls = `relative ${labelCls} text-ink/80 transition-colors hover:text-ink`;
                return (
                  <li
                    key={item.label}
                    ref={(el) => {
                      itemRefs.current[i] = el;
                    }}
                    className="relative"
                  >
                    {item.menu ? (
                      <>
                        <button
                          type="button"
                          className={textCls}
                          aria-expanded={openMenu === i}
                          aria-controls={`menu-${i}`}
                          aria-current={selected === i ? "page" : undefined}
                          onPointerEnter={(e) => {
                            if (e.pointerType === "mouse") {
                              cancelClose();
                              setOpenMenu(i);
                            }
                          }}
                          onClick={() => setOpenMenu(openMenu === i ? null : i)}
                        >
                          {item.label}
                          <Chevron open={openMenu === i} />
                        </button>
                        <div
                          id={`menu-${i}`}
                          className={`absolute left-0 top-full pt-3 transition-all duration-300 ${
                            openMenu === i ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                          }`}
                        >
                          <ul className="w-[290px] rounded-3xl border border-white/70 bg-[rgba(250,248,245,0.96)] p-2 text-ink shadow-[0_18px_50px_-14px_rgba(20,20,20,0.28)] backdrop-blur-xl">
                            {item.menu.map((sub) => (
                              <li key={sub.label}>
                                <Link
                                  href={sub.href}
                                  onClick={choose}
                                  className="group flex items-center justify-between rounded-2xl px-4 py-3 transition-colors hover:bg-ink/5"
                                >
                                  <span>
                                    <span className="block text-[0.95rem] font-medium">{sub.label}</span>
                                    <span className="block text-xs text-muted">{sub.note}</span>
                                  </span>
                                  <span className="-translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100">
                                    →
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className={textCls}
                        onClick={choose}
                        aria-current={selected === i ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}

              {/* White copy of the labels, clipped to the drip so text stays readable on it */}
              <li aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div ref={inkTextRef} className="flex h-full items-center text-white" style={{ clipPath: "inset(50%)" }}>
                  {NAV.map((item, i) => (
                    <span key={item.label} className={labelCls}>
                      {item.label}
                      {item.menu && <Chevron open={openMenu === i} />}
                    </span>
                  ))}
                </div>
              </li>
            </ul>
          </nav>

          <Link
            href="/bag"
            data-bag-target
            onClick={choose}
            className="ml-1 flex h-10 items-center gap-2 rounded-full bg-white/70 px-4 text-[0.9rem] font-medium text-ink shadow-[inset_0_0_0_1px_rgba(20,20,20,0.08)] transition-colors hover:bg-white"
          >
            <BagIcon />
            Bag
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[0.7rem] tabular-nums text-white">
              {bagCount}
            </span>
          </Link>
        </div>

        {/* Mobile / tablet: bag + glass menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/bag"
            data-bag-target
            aria-label={`Bag, ${bagCount} items`}
            className="glass relative grid h-12 w-12 place-items-center rounded-full"
          >
            <BagIcon />
            {bagCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[0.65rem] text-white">
                {bagCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="glass grid h-12 w-12 place-items-center rounded-full"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span className="relative block h-[14px] w-5" aria-hidden="true">
              <i
                className={`absolute right-0 top-0 h-0.5 w-5 rounded-sm bg-ink transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)] ${
                  mobileOpen ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <i
                className={`absolute right-0 top-[6px] h-0.5 rounded-sm bg-ink transition-[width,opacity] duration-300 ease-[cubic-bezier(.65,0,.35,1)] ${
                  mobileOpen ? "w-0 opacity-0" : "w-3 opacity-100"
                }`}
              />
              <i
                className={`absolute right-0 top-[12px] h-0.5 w-5 rounded-sm bg-ink transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)] ${
                  mobileOpen ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile full-screen frosted menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 -z-10 flex flex-col overflow-y-auto bg-bone/70 px-6 pb-8 pt-28 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="flex flex-col">
          {MOBILE_NAV.map((item, i) => (
            <li
              key={item.label}
              className={`border-b border-line transition-all duration-500 ${
                mobileOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
              style={{ transitionDelay: mobileOpen ? `${80 + i * 50}ms` : "0ms" }}
            >
              {item.menu ? (
                <>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 font-serif text-4xl"
                    aria-expanded={mobileSection === i}
                    onClick={() => setMobileSection(mobileSection === i ? null : i)}
                  >
                    {item.label}
                    <Chevron open={mobileSection === i} />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      mobileSection === i ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]"
                    }`}
                  >
                    <ul className="overflow-hidden">
                      {item.menu.map((sub) => (
                        <li key={sub.label}>
                          <Link
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-baseline justify-between py-2 text-lg"
                          >
                            {sub.label}
                            <span className="text-sm text-muted">{sub.note}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-4 font-serif text-4xl ${NAV[selected]?.href === item.href ? "" : "text-ink/70"}`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <Link
          href="/bag"
          onClick={() => setMobileOpen(false)}
          className="mt-10 flex h-14 shrink-0 items-center justify-center gap-2 rounded-full bg-ink text-white"
        >
          <BagIcon /> Bag ({bagCount})
        </Link>
      </div>
    </header>
  );
}
