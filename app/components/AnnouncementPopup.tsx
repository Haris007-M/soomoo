"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

// A pop-up announcement from the admin. Shown once per visit (per browser tab session), after a short delay.
export default function AnnouncementPopup({ id, message, label, url }: { id: string; message: string; label: string | null; url: string | null }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const key = `soomoo-popup-${id}`;
    if (sessionStorage.getItem(key)) return;
    const t = window.setTimeout(() => setOpen(true), 2500);
    return () => window.clearTimeout(t);
  }, [id]);

  const close = useCallback(() => {
    sessionStorage.setItem(`soomoo-popup-${id}`, "1");
    setOpen(false);
  }, [id]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!open) return null;
  const internal = url?.startsWith("/");
  const cta = "mt-5 inline-flex h-12 items-center gap-3 rounded-full bg-ink px-6 text-white";
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/40 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Announcement" onClick={close}>
      <div className="relative w-full max-w-md rounded-[1.75rem] bg-bone p-8 text-center shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5">
          ✕
        </button>
        <p className="font-serif text-[clamp(1.8rem,5vw,2.4rem)] leading-tight">{message}</p>
        {label && url &&
          (internal ? (
            <Link href={url} onClick={close} className={cta}>
              {label} <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <a href={url} target="_blank" rel="noopener noreferrer" onClick={close} className={cta}>
              {label} <span aria-hidden="true">→</span>
            </a>
          ))}
      </div>
    </div>
  );
}
