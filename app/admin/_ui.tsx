import type { ReactNode } from "react";

// Small shared pieces for the admin screens, so every page looks the same.

export const input = "h-11 w-full rounded-xl border border-line bg-white px-3.5 text-[0.95rem] outline-none focus:border-ink";
export const area = "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[0.95rem] outline-none focus:border-ink";
export const btn = "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-[0.9rem] font-medium text-white disabled:opacity-50";
export const btnGhost = "inline-flex h-9 items-center justify-center rounded-full border border-white/80 bg-white/70 px-3.5 text-[0.82rem] hover:border-ink";
export const btnDanger = "inline-flex h-9 items-center justify-center rounded-full border border-[#e3b8ae] bg-white px-3.5 text-[0.82rem] text-[#a2412f] hover:bg-[#fbeeea]";

export function Title({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="font-serif text-[clamp(2rem,3.6vw,2.8rem)] leading-none">{title}</h1>
        {sub && <p className="mt-2 max-w-xl text-sm text-muted">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({ title, children, className = "" }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`glass-panel rounded-3xl p-5 md:p-6 ${className}`}>
      {title && <h2 className="mb-4 text-[0.95rem] font-medium tracking-[-0.01em]">{title}</h2>}
      {children}
    </section>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span className="font-medium">{label}</span>
      {children}
      {hint && <span className="text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function Notice({ kind, children }: { kind: "ok" | "error" | "info"; children: ReactNode }) {
  const tone = kind === "ok" ? "border-[#b9d9c2] bg-[#eef7f0] text-[#2f6b3f]" : kind === "error" ? "border-[#e3b8ae] bg-[#fbeeea] text-[#a2412f]" : "border-line bg-white text-ink";
  return <p className={`mb-5 rounded-xl border px-4 py-3 text-sm ${tone}`}>{children}</p>;
}

export function Pill({ children, tone = "grey" }: { children: ReactNode; tone?: "grey" | "green" | "amber" | "red" | "blue" }) {
  const t = { grey: "bg-ink/8 text-ink/70", green: "bg-[#dff0e3] text-[#2f6b3f]", amber: "bg-[#faecd0] text-[#8a5a10]", red: "bg-[#f7ddd6] text-[#a2412f]", blue: "bg-[#dce8f7] text-[#2b5a96]" }[tone];
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${t}`}>{children}</span>;
}

export const dateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" });
export const dateOnly = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Karachi" });

// Read ?ok= and ?error= from the URL for the notice shown after an action.
export function Flash({ ok, error }: { ok?: string; error?: string }) {
  if (error) return <Notice kind="error">{error}</Notice>;
  if (ok) return <Notice kind="ok">{ok}</Notice>;
  return null;
}

export const flashUrl = (path: string, key: "ok" | "error", message: string) => `${path}?${key}=${encodeURIComponent(message)}`;
export const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
export const int = (f: FormData, k: string, fallback = 0) => {
  const n = Math.round(Number(str(f, k).replace(/,/g, "")));
  return Number.isFinite(n) ? n : fallback;
};
// A date picked in the admin (YYYY-MM-DD) as the end of that day in Pakistan time.
export const endOfDay = (d: string) => (d ? `${d}T23:59:59+05:00` : null);
export const startOfDay = (d: string) => (d ? `${d}T00:00:00+05:00` : null);

export const STATUS_TONE: Record<string, "blue" | "amber" | "green" | "grey" | "red"> = { new: "blue", confirmed: "amber", shipped: "amber", delivered: "green", cancelled: "red" };
// Clock helpers live here (not inside page components) because pages render on the server per request.
export const nowMs = () => Date.now();
export const daysAgoIso = (n: number) => new Date(Date.now() - n * 864e5).toISOString();
export const STATUSES = ["new", "confirmed", "shipped", "delivered", "cancelled"] as const;
