import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70svh] w-full max-w-[1400px] flex-col items-start justify-center px-4 pt-28 md:px-8">
      <p className="text-sm text-muted">404</p>
      <h1 className="mt-2 font-serif text-6xl md:text-8xl">Lost in the cold.</h1>
      <p className="mt-4 text-muted">This page doesn’t exist.</p>
      <Link href="/shop" className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-ink px-6 text-white">
        Back to the shop <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
