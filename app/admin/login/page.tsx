import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Logo from "../../components/Logo";
import { LeafShadow } from "../../components/heroes/Heroes";
import { BRAND } from "../../lib/brand";
import { bySlug, getProducts } from "../../lib/catalog";
import { getProduct, type Product } from "../../lib/products";
import { hasSupabase } from "../../lib/supabase/env";
import LoginForm from "./LoginForm";

// The admin reads the signed-in session and live data on every visit, so it is allowed to block (not an instant-navigation page).
export const instant = false;

export default function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <main className="grid min-h-svh place-items-center px-4 py-6 md:px-8">
      {/* Same warm card, leaf shadow and melting portrait as the home page hero */}
      <div className="relative grid w-full max-w-[1100px] overflow-hidden rounded-[2rem] bg-[linear-gradient(105deg,#ede8e0_0%,#e7e1d8_60%,#e2dbd1_100%)] shadow-[0_30px_80px_-40px_rgba(43,42,38,0.35)] md:min-h-[640px] md:grid-cols-[0.9fr_1.1fr]">
        <LeafShadow />

        <div className="relative z-10 flex flex-col justify-between gap-12 px-7 pb-4 pt-9 md:px-[clamp(32px,5vw,64px)] md:py-12">
          <Link href="/" aria-label="soomoo home" className="w-fit">
            <Logo size="lg" />
          </Link>

          <div>
            <p className="mb-3 text-sm text-muted">Admin</p>
            <h1 className="font-serif text-[clamp(2.6rem,4.6vw,3.9rem)] leading-[0.95] tracking-[-0.02em]">Welcome back.</h1>
            <p className="mt-3 max-w-[22em] text-[0.95rem] text-muted">Sign in to manage products, orders and the store.</p>
            <div className="mt-8 max-w-sm">
              <Suspense fallback={<div className="h-48" />}>
                <Form searchParams={searchParams} />
              </Suspense>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 text-[0.8rem] text-muted">
            <Link href="/" className="hover:text-ink">
              ← Back to store
            </Link>
            <span>Private area</span>
          </div>
        </div>

        <div className="relative h-[280px] md:h-auto">
          <Suspense fallback={null}>
            <Art />
          </Suspense>
          <span className="glass absolute bottom-5 right-5 z-10 rounded-2xl px-4 py-2.5 text-xs text-ink/70">{BRAND.season}</span>
        </div>
      </div>
    </main>
  );
}

async function Art() {
  const featured = (bySlug(await getProducts(), "black-leather-jacket") ?? getProduct("black-leather-jacket")) as Product;
  return (
    <Image
      src={featured.images[0]}
      alt=""
      fill
      preload
      sizes="(min-width: 768px) 55vw, 100vw"
      className="object-cover object-[50%_8%] mix-blend-multiply [mask-image:linear-gradient(180deg,transparent_0,#000_22%)] md:object-[50%_8%] md:[mask-image:linear-gradient(90deg,transparent_0,#000_22%)]"
    />
  );
}

async function Form({ searchParams }: { searchParams: PageProps<"/admin/login">["searchParams"] }) {
  const sp = await searchParams;
  const error = typeof sp.error === "string" ? sp.error : "";
  if (!hasSupabase()) {
    return (
      <p className="rounded-2xl border border-line bg-white/70 px-4 py-3 text-sm text-muted">
        Supabase is not connected yet. Add the keys to .env.local (see .env.local.example), restart the dev server, then come back.
      </p>
    );
  }
  return <LoginForm error={error} />;
}
