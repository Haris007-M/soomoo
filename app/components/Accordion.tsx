"use client";

import { useRef } from "react";

// FAQ rows: the height eases open and closed (Web Animations); instant for reduced motion.
// Uses the native <details> element, so it still works without scripts.
function Row({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const anim = useRef<Animation | null>(null);
  const timer = useRef(0);
  const want = useRef(!!defaultOpen);

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    const d = ref.current;
    if (!d) return;
    want.current = !want.current;
    if (!d.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      d.open = want.current;
      return;
    }
    const from = d.offsetHeight;
    if (anim.current) {
      anim.current.onfinish = null;
      anim.current.cancel();
      window.clearTimeout(timer.current);
    }
    d.style.overflow = "hidden";
    let to: number;
    if (want.current) {
      d.open = true;
      to = d.offsetHeight;
    } else {
      d.open = false;
      to = d.offsetHeight;
      d.open = true;
    }
    const a2 = d.animate({ height: [`${from}px`, `${to}px`] }, { duration: 380, easing: "cubic-bezier(.65,0,.35,1)" });
    anim.current = a2;
    const done = () => {
      if (anim.current !== a2) return;
      window.clearTimeout(timer.current);
      anim.current = null;
      d.open = want.current;
      d.style.overflow = "";
    };
    a2.onfinish = done;
    timer.current = window.setTimeout(done, 420);
  };

  return (
    <details ref={ref} open={defaultOpen} className="group border-t border-line py-3.5">
      <summary onClick={toggle} className="flex cursor-pointer list-none justify-between font-medium [&::-webkit-details-marker]:hidden">
        {q}
        <span aria-hidden="true" className="font-normal">
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">–</span>
        </span>
      </summary>
      <p className="mt-2.5 text-[0.92rem] text-muted">{a}</p>
    </details>
  );
}

export default function Accordion({ items, openFirst = false }: { items: { q: string; a: string }[]; openFirst?: boolean }) {
  return (
    <div>
      {items.map((it, i) => (
        <Row key={it.q} q={it.q} a={it.a} defaultOpen={openFirst && i === 0} />
      ))}
    </div>
  );
}
