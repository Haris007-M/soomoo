import { BRAND } from "../lib/brand";

// Temporary logo: two linked rings (the "oo" in soomoo) + wordmark.
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 40 24"
        className="h-5 w-auto"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
      >
        <circle cx="12" cy="12" r="8.4" />
        <circle cx="28" cy="12" r="8.4" />
      </svg>
      <span className="text-[1.35rem] font-semibold leading-none tracking-[-0.04em]">
        {BRAND.name}
      </span>
    </span>
  );
}
