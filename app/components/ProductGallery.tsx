"use client";

import Image from "next/image";
import { useState } from "react";

// One big photo with the rest as small ones beside it (below it on phones). Tap a small photo to see it big.
export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const many = images.length > 1;
  return (
    <div className={`grid gap-2.5 ${many ? "md:grid-cols-[minmax(0,1fr)_minmax(0,6.4fr)]" : ""}`}>
      <div data-fly-source className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] bg-sand md:order-2 md:self-start">
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={i === 0 ? name : `${name}, photo ${i + 1}`}
            aria-hidden={i !== active}
            fill
            preload={i === 0}
            loading={i === 1 ? "eager" : undefined} // the flat shot, used by the add-to-bag animation
            sizes="(min-width: 1024px) 46vw, (min-width: 768px) 82vw, 100vw"
            className={`object-cover object-top transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      {many && (
        <div className="grid grid-cols-6 content-start gap-2 md:order-1 md:grid-cols-1 md:gap-2.5" role="group" aria-label="Photos">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1} of ${images.length}`}
              aria-pressed={i === active}
              className={`relative aspect-[3/4] overflow-hidden rounded-xl bg-sand transition-opacity md:rounded-2xl ${
                i === active ? "outline outline-2 -outline-offset-2 outline-ink" : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={src} alt="" fill sizes="(min-width: 768px) 110px, 16vw" className="object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
