"use client";

import { useEffect } from "react";

// Pointer depth for the whole shop (styles in globals.css, "3D motion").
// [data-tilt] cards lean toward the cursor; [data-scene] layers shift by their own --depth.
// Mouse only: touch screens and reduced motion keep just the scroll effects or nothing.
export default function Motion() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let card: HTMLElement | null = null;
    let raf = 0;
    let last: PointerEvent | null = null;
    const reset = () => {
      card?.style.removeProperty("--rx");
      card?.style.removeProperty("--ry");
      card = null;
    };
    const apply = () => {
      raf = 0;
      const el = last?.target instanceof Element ? last.target : null;
      if (!last || !el) return;
      const next = el.closest<HTMLElement>("[data-tilt]");
      if (next !== card) reset();
      if (next) {
        card = next;
        const r = next.getBoundingClientRect();
        next.style.setProperty("--ry", `${(((last.clientX - r.left) / r.width - 0.5) * 12).toFixed(2)}deg`);
        next.style.setProperty("--rx", `${((0.5 - (last.clientY - r.top) / r.height) * 9).toFixed(2)}deg`);
      }
      const scene = el.closest<HTMLElement>("[data-scene]");
      if (scene) {
        const r = scene.getBoundingClientRect();
        scene.style.setProperty("--px", ((last.clientX - r.left) / r.width - 0.5).toFixed(3));
        scene.style.setProperty("--py", ((last.clientY - r.top) / r.height - 0.5).toFixed(3));
      }
    };
    const move = (e: PointerEvent) => {
      last = e;
      raf ||= requestAnimationFrame(apply);
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      reset();
    };
  }, []);
  return null;
}
