"use client";

import { useEffect, useRef, useState } from "react";

// The model is shown head to foot: on phones the film sits above the title, on desktop it fills the 21:9 banner.
const FILM = "absolute inset-x-0 top-0 h-[calc(100%-11.5rem)] w-full object-cover md:h-full";

// Silent looping film in a banner. clip is the path without extension: .mp4 is the film, .webp its first frame.
// It loads and plays only while on screen.
// With reduced motion it stays on the first frame until the visitor presses play.
export default function BannerVideo({ clip, alt }: { clip: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false); // the visitor's choice, or reduced motion
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause();
      else if (!stopped.current) v.play().catch(() => {});
    }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <div className="absolute inset-0 bg-[#0a0b0d]" />
      <img src={`${clip}.webp`} alt={alt} loading="lazy" className={FILM} />
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={FILM}
      >
        <source src={`${clip}.mp4`} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="glass absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full md:right-6 md:top-6"
      >
        <svg viewBox="0 0 12 12" fill="currentColor" className="h-3 w-3" aria-hidden="true">
          <path d={playing ? "M2 1h3v10H2zM7 1h3v10H7z" : "M2.5 1v10l8-5z"} />
        </svg>
      </button>
    </>
  );
}
