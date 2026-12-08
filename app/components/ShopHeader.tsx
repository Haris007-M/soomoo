import Image from "next/image";
import Link from "next/link";
import { CATEGORIES } from "../lib/products";

// Title and piece count on the left, a big photo on the right, category tabs below.
export default function ShopHeader({ title, count, image, current }: { title: string; count: number; image: string; current?: string }) {
  const local = image.startsWith("/"); // full product shots are shown whole, not cropped
  const tabs = [{ slug: "", name: "All" }, ...CATEGORIES];
  return (
    <div className="pt-[110px]">
      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col justify-end py-2">
          <h1 className="font-serif text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.88] tracking-[-0.02em]">{title}</h1>
          <p className="mt-3.5 text-muted">
            {count} {count === 1 ? "piece" : "pieces"}
          </p>
        </div>
        <div className={`relative overflow-hidden rounded-[1.75rem] ${local ? "min-h-[320px] bg-sand " : "min-h-[260px] bg-sand"}`}>
          <Image src={image} alt="" fill preload sizes="(min-width: 768px) 55vw, 100vw" className={local ? "object-contain py-3" : "object-cover object-[50%_30%]"} />
        </div>
      </div>
      <nav aria-label="Categories" className="mb-[22px] mt-[26px] flex flex-wrap gap-2">
        {tabs.map((t) => {
          const on = (current ?? "") === t.slug;
          return (
            <Link
              key={t.name}
              href={t.slug ? `/shop/${t.slug}` : "/shop"}
              aria-current={on ? "page" : undefined}
              className={`inline-flex h-[42px] items-center rounded-full border px-[18px] text-[0.9rem] ${on ? "border-ink bg-ink text-white" : "border-line"}`}
            >
              {t.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
