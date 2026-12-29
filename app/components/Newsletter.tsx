"use client";

import Image from "next/image";
import { useState } from "react";

// Sign-up card. Nothing is sent yet: the store isn't live.
export default function Newsletter({ image, alt = "" }: { image: string; alt?: string }) {
  const [msg, setMsg] = useState("");
  return (
    <div className="grid overflow-hidden rounded-[2rem] bg-ink text-white md:grid-cols-2">
      <div className="relative min-h-[220px] md:min-h-[320px]">
        <Image src={image} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
      </div>
      <div className="flex flex-col justify-center gap-[18px] p-[clamp(28px,5vw,64px)]">
        <h2 className="font-serif text-[clamp(2.4rem,4.4vw,4rem)] leading-[0.95]">First to know.</h2>
        <p className="text-white/65">New drops and early access. No spam.</p>
        <form
          className="flex flex-wrap gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            setMsg("Thanks — sign-up opens with the store launch. Nothing was sent yet.");
            e.currentTarget.reset();
          }}
        >
          <input
            type="email"
            required
            placeholder="Your email"
            aria-label="Email"
            className="h-[52px] flex-[1_1_220px] rounded-full border-0 bg-white/12 px-5 text-base text-white outline-none placeholder:text-white/50"
          />
          <button className="inline-flex h-[52px] items-center gap-3 rounded-full bg-white px-[26px] text-[0.95rem] text-ink">
            Join <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="min-h-[1.2em] text-sm text-white/70" aria-live="polite">
          {msg}
        </p>
      </div>
    </div>
  );
}
