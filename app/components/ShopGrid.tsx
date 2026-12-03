"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "../lib/products";

// "Who for" lives in the URL (?for=men / ?for=women) so the Him / Her links on the home page land filtered.
const WHO = [
  { id: "all", label: "Everyone" },
  { id: "men", label: "Him" },
  { id: "women", label: "Her" },
] as const;

const SORTS = [
  { id: "new", label: "Newest" },
  { id: "low", label: "Price: low to high" },
  { id: "high", label: "Price: high to low" },
] as const;

export default function ShopGrid({ products }: { products: Product[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const forParam = params.get("for");
  const who = forParam === "men" || forParam === "women" ? forParam : "all";
  const [sort, setSort] = useState<(typeof SORTS)[number]["id"]>("new");

  const shown = products
    .filter((p) => who === "all" || p.gender === who || p.gender === "unisex")
    .sort((a, b) => (sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : Number(!!b.isNew) - Number(!!a.isNew)));

  return (
    <>
      <div className="mb-[22px] flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Who for">
          {WHO.map((w) => (
            <button
              key={w.id}
              type="button"
              aria-pressed={who === w.id}
              onClick={() => router.replace(w.id === "all" ? pathname : `${pathname}?for=${w.id}`, { scroll: false })}
              className={`inline-flex h-[42px] items-center rounded-full border px-[18px] text-[0.9rem] ${
                who === w.id ? "border-ink bg-ink text-white" : "border-line text-ink"
              }`}
            >
              {w.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2">
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="h-[42px] rounded-full border border-line bg-transparent px-3.5 text-ink outline-none"
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-7 lg:grid-cols-4">
        {shown.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
      {shown.length === 0 && <p className="text-muted">Nothing here yet.</p>}
    </>
  );
}
