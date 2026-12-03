import Link from "next/link";

const COLS = [
  {
    title: "Shop",
    links: [
      { label: "All", href: "/shop" },
      { label: "Coats", href: "/shop/coats" },
      { label: "Jackets", href: "/shop/jackets" },
      { label: "Hoodies", href: "/shop/hoodies" },
    ],
  },
  {
    title: "soomoo",
    links: [
      { label: "Lookbook", href: "/lookbook" },
      { label: "Blog", href: "/blog" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Shipping & returns", href: "/shipping" },
      { label: "Size guide", href: "/size-guide" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

// Frosted glass panel over a big "soomoo" wordmark: the word shows sharp above the panel and melts into a blur behind it.
export default function Footer() {
  return (
    <footer className="relative mx-auto mt-[clamp(56px,7vw,110px)] w-full max-w-[1400px] px-4 pb-7 md:px-8">
      <p aria-hidden="true" className="relative z-0 select-none font-serif text-[clamp(5rem,19vw,17rem)] leading-[0.8] tracking-[-0.04em]">
        soomoo
      </p>
      <div
        className="reveal relative z-10 rounded-[1.75rem] border border-white/65 bg-white/40 p-[clamp(22px,3vw,40px)] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_18px_50px_-18px_rgba(20,20,20,0.25)] backdrop-blur-[26px] backdrop-saturate-180"
        style={{ marginTop: "calc(clamp(5rem, 19vw, 17rem) * -0.27)" }}
      >
        <div className="grid grid-cols-2 gap-7 lg:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))]">
          <p className="max-w-[18em] text-muted">Coats, jackets and hoodies. Fewer pieces, made to last.</p>
          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="mb-3 text-sm font-medium text-muted">{c.title}</h4>
              <ul className="grid gap-2 text-[0.92rem]">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="underline-offset-[3px] hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-[34px] flex flex-wrap justify-between gap-4 border-t border-ink/10 pt-4 text-xs text-muted">
          <span>
            © 2026 soomoo ·{" "}
            <Link href="/privacy" className="underline-offset-[3px] hover:underline">
              Privacy
            </Link>{" "}
            ·{" "}
            <Link href="/terms" className="underline-offset-[3px] hover:underline">
              Terms
            </Link>
          </span>
          <span>Sample site — products and prices are placeholders</span>
        </div>
      </div>
    </footer>
  );
}
