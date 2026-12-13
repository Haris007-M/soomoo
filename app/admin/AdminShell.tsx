import Link from "next/link";
import Logo from "../components/Logo";
import { signOut } from "./login/actions";
import AdminNav from "./AdminNav";
import { btnGhost } from "./_ui";

// The frame around every admin screen: soft colour, a glass sidebar with the logo and the liquid-drop nav.
export default function AdminShell({ email, children }: { email: string; children: React.ReactNode }) {
  return (
    <div className="relative min-h-svh">
      {/* Soft colour behind the glass, so the panels have something to blur */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#e7d6bf] opacity-70 blur-[90px]" />
        <div className="absolute -bottom-32 left-1/3 h-[460px] w-[460px] rounded-full bg-[#d5e0d6] opacity-70 blur-[100px]" />
        <div className="absolute -right-24 top-1/4 h-[380px] w-[380px] rounded-full bg-[#d9deea] opacity-70 blur-[90px]" />
      </div>

      <div className="relative mx-auto grid max-w-[1500px] gap-4 p-3 md:grid-cols-[260px_minmax(0,1fr)] md:gap-6 md:p-5">
        <aside className="glass-panel flex flex-col gap-4 rounded-[1.75rem] p-4 md:sticky md:top-5 md:h-[calc(100svh-2.5rem)] md:gap-6 md:p-5">
          <div className="flex items-center justify-between gap-3">
            <Link href="/admin" aria-label="soomoo admin home" className="flex flex-col gap-1.5">
              <Logo size="lg" />
              <span className="pl-0.5 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-muted">Admin</span>
            </Link>
            <form action={signOut} className="md:hidden">
              <button className={btnGhost}>Sign out</button>
            </form>
          </div>

          <AdminNav />

          <div className="mt-auto hidden rounded-2xl border border-white/70 bg-white/50 p-3 md:block">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-sm font-medium uppercase text-white">{email[0]}</span>
              <div className="min-w-0">
                <p className="truncate text-[0.82rem] font-medium">{email}</p>
                <p className="text-[0.72rem] text-muted">Superadmin</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <Link href="/" className={`${btnGhost} flex-1 whitespace-nowrap`}>
                View site
              </Link>
              <form action={signOut} className="flex-1">
                <button className={`${btnGhost} w-full whitespace-nowrap`}>Sign out</button>
              </form>
            </div>
          </div>
        </aside>

        <div className="min-w-0 pb-16 md:pt-1">{children}</div>
      </div>
    </div>
  );
}
