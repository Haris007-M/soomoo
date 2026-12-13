"use client";

import { useSyncExternalStore } from "react";

// Tiny bag store kept in localStorage. No checkout yet.
export type CartItem = { slug: string; color: string; size: string; qty: number };

const KEY = "soomoo-bag";
const EMPTY: CartItem[] = [];
let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    items = raw ? (JSON.parse(raw) as CartItem[]) : EMPTY;
  } catch {
    items = EMPTY;
  }
}

function commit(next: CartItem[]) {
  items = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: keep in memory */
  }
  listeners.forEach((l) => l());
}

const same = (a: CartItem, b: Omit<CartItem, "qty">) =>
  a.slug === b.slug && a.color === b.color && a.size === b.size;

export const cart = {
  add(item: Omit<CartItem, "qty">) {
    load();
    const found = items.find((i) => same(i, item));
    commit(found ? items.map((i) => (same(i, item) ? { ...i, qty: i.qty + 1 } : i)) : [...items, { ...item, qty: 1 }]);
  },
  clear() {
    load();
    commit(EMPTY);
  },
  setQty(item: Omit<CartItem, "qty">, qty: number) {
    load();
    commit(qty <= 0 ? items.filter((i) => !same(i, item)) : items.map((i) => (same(i, item) ? { ...i, qty } : i)));
  },
};

function subscribe(l: () => void) {
  load();
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      load();
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCart() {
  return useSyncExternalStore(
    subscribe,
    () => items,
    () => EMPTY,
  );
}

export const countOf = (list: CartItem[]) => list.reduce((n, i) => n + i.qty, 0);
