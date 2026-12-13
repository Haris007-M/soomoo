import Link from "next/link";
import { requireAdmin } from "../../lib/supabase/auth";
import { formatPrice } from "../../lib/money";
import { Card, dateTime, daysAgoIso, Pill, STATUS_TONE, Title } from "../_ui";

type Ev = { type: string; path: string | null; session_id: string | null; source: string | null; created_at: string };
type Ord = { total: number; status: string; created_at: string };

const day = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" });
const top = (map: Map<string, number>, n = 6) => [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
const bump = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);

// The admin reads the signed-in session and live data on every visit, so it is allowed to block (not an instant-navigation page).
export const instant = false;

export default async function Dashboard() {
  const { supabase } = await requireAdmin();
  const d7 = daysAgoIso(7);
  const d30 = daysAgoIso(30);

  const [newOrders, orders30, events, products, coupons, recent] = await Promise.all([
    supabase.from("orders").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("orders").select("total,status,created_at").gte("created_at", d30).limit(2000),
    supabase.from("events").select("type,path,session_id,source,created_at").gte("created_at", d7).order("created_at", { ascending: false }).limit(20000),
    supabase.from("products").select("id", { count: "exact", head: true }),
    supabase.from("coupons").select("id", { count: "exact", head: true }).eq("is_active", true),
    supabase.from("orders").select("id,order_no,customer_name,total,status,created_at").order("created_at", { ascending: false }).limit(6),
  ]);

  const ords = (orders30.data ?? []) as Ord[];
  const live = ords.filter((o) => o.status !== "cancelled");
  const revenue = live.reduce((n, o) => n + o.total, 0);
  const orders7 = ords.filter((o) => o.created_at >= d7).length;

  const evs = (events.data ?? []) as Ev[];
  const views = evs.filter((e) => e.type === "page_view");
  const visitors = new Set(views.map((e) => e.session_id).filter(Boolean)).size;
  const bags = evs.filter((e) => e.type === "add_to_bag").length;
  const pages = new Map<string, number>();
  const sources = new Map<string, number>();
  const perDay = new Map<string, number>();
  for (let i = 6; i >= 0; i--) perDay.set(day(daysAgoIso(i)), 0);
  for (const v of views) {
    if (v.path) bump(pages, v.path);
    bump(sources, v.source || "direct");
    const k = day(v.created_at);
    if (perDay.has(k)) bump(perDay, k);
  }
  const max = Math.max(1, ...perDay.values());
  const conv = visitors ? ((orders7 / visitors) * 100).toFixed(1) : "0";

  const stats = [
    { label: "New orders", value: String(newOrders.count ?? 0), note: "waiting for you", href: "/admin/orders?status=new" },
    { label: "Revenue, 30 days", value: formatPrice(revenue), note: `${live.length} orders` },
    { label: "Visitors, 7 days", value: String(visitors), note: `${views.length} page views` },
    { label: "Added to bag, 7 days", value: String(bags), note: `${conv}% of visitors ordered` },
    { label: "Products", value: String(products.count ?? 0), note: "in the catalogue", href: "/admin/products" },
    { label: "Active coupons", value: String(coupons.count ?? 0), note: "live codes", href: "/admin/coupons" },
  ];

  return (
    <>
      <Title title="Dashboard" sub="How the shop is doing. Visit numbers start counting once the site is live with Supabase connected." />
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
        {stats.map((s) => {
          const body = (
            <>
              <p className="text-sm text-muted">{s.label}</p>
              <p className="mt-1 font-serif text-4xl leading-none tabular-nums">{s.value}</p>
              <p className="mt-2 text-xs text-muted">{s.note}</p>
            </>
          );
          return s.href ? (
            <Link key={s.label} href={s.href} className="glass-panel rounded-3xl p-5 transition duration-300 hover:-translate-y-0.5">
              {body}
            </Link>
          ) : (
            <div key={s.label} className="glass-panel rounded-3xl p-5">
              {body}
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Page views, last 7 days">
          <div className="flex h-36 items-end gap-2" role="img" aria-label="Bar chart of daily page views">
            {[...perDay.entries()].map(([k, n]) => (
              <div key={k} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-xs tabular-nums text-muted">{n}</span>
                <div className="w-full rounded-t-md bg-ink" style={{ height: `${Math.max(4, (n / max) * 100)}px` }} />
                <span className="text-[0.7rem] text-muted">{k.slice(8)}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Recent orders">
          {(recent.data ?? []).length === 0 ? (
            <p className="text-sm text-muted">No orders yet.</p>
          ) : (
            <ul className="grid gap-2 text-sm">
              {(recent.data ?? []).map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-3">
                  <span className="min-w-0 truncate">
                    <b className="font-medium">#{o.order_no}</b> {o.customer_name} <span className="text-muted">· {dateTime(o.created_at)}</span>
                  </span>
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    <span className="tabular-nums">{formatPrice(o.total)}</span>
                    <Pill tone={STATUS_TONE[o.status] ?? "grey"}>{o.status}</Pill>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card title="Top pages">
          <Rank rows={top(pages)} />
        </Card>
        <Card title="Where visitors come from">
          <Rank rows={top(sources)} />
        </Card>
      </div>
    </>
  );
}

function Rank({ rows }: { rows: [string, number][] }) {
  if (rows.length === 0) return <p className="text-sm text-muted">Nothing yet.</p>;
  return (
    <ul className="grid gap-1.5 text-sm">
      {rows.map(([k, n]) => (
        <li key={k} className="flex justify-between gap-3">
          <span className="truncate">{k}</span>
          <span className="tabular-nums text-muted">{n}</span>
        </li>
      ))}
    </ul>
  );
}
