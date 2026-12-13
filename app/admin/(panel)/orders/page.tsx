import Link from "next/link";
import { requireAdmin } from "../../../lib/supabase/auth";
import { formatPrice } from "../../../lib/money";
import { area, btnGhost, dateTime, Flash, Pill, STATUS_TONE, STATUSES, Title } from "../../_ui";
import { saveOrderNote, setOrderStatus } from "./actions";

// The admin reads the signed-in session and live data on every visit, so it is allowed to block (not an instant-navigation page).
export const instant = false;

export const metadata = { title: "Orders" };

type Item = { name: string; color: string; size: string; qty: number; price: number };

export default async function Orders({ searchParams }: PageProps<"/admin/orders">) {
  const sp = await searchParams;
  const status = typeof sp.status === "string" && (STATUSES as readonly string[]).includes(sp.status) ? sp.status : "";
  const { supabase } = await requireAdmin();
  let q = supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(300);
  if (status) q = q.eq("status", status);
  const { data } = await q;
  const rows = data ?? [];

  return (
    <>
      <Title title="Orders" sub="Every order placed from the bag. Customers finish by pressing Send in WhatsApp, so confirm with them there." />
      <Flash ok={typeof sp.ok === "string" ? sp.ok : undefined} error={typeof sp.error === "string" ? sp.error : undefined} />

      <div className="mb-4 flex flex-wrap gap-2 text-sm">
        {[["", "All"], ...STATUSES.map((s) => [s, s[0].toUpperCase() + s.slice(1)])].map(([v, label]) => (
          <Link key={v} href={v ? `/admin/orders?status=${v}` : "/admin/orders"} className={`rounded-full border px-3.5 py-1.5 ${status === v ? "border-ink bg-ink text-white" : "border-line bg-white"}`}>
            {label}
          </Link>
        ))}
      </div>

      {rows.length === 0 ? (
        <p className="text-sm text-muted">No orders here yet.</p>
      ) : (
        <ul className="grid gap-3">
          {rows.map((o) => {
            const items = o.items as Item[];
            const wa = `https://wa.me/${String(o.phone).replace(/\D/g, "").replace(/^0/, "92")}?text=${encodeURIComponent(`Hi ${o.customer_name}, this is soomoo about your order #${o.order_no}.`)}`;
            return (
              <li key={o.id} className="glass-panel rounded-3xl p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-medium">
                    #{o.order_no} · {o.customer_name} <span className="font-normal text-muted">· {dateTime(o.created_at)}</span>
                  </p>
                  <span className="flex items-center gap-3">
                    <span className="tabular-nums">{formatPrice(o.total)}</span>
                    <Pill tone={STATUS_TONE[o.status] ?? "grey"}>{o.status}</Pill>
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {items.map((i) => `${i.qty}× ${i.name} (${i.color}, ${i.size})`).join(" · ")}
                </p>
                <details className="mt-3 text-sm">
                  <summary className="cursor-pointer underline">Details</summary>
                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    <div className="grid gap-1">
                      <p><b className="font-medium">Phone:</b> {o.phone}</p>
                      <p><b className="font-medium">City:</b> {o.city}</p>
                      <p><b className="font-medium">Address:</b> {o.address}</p>
                      {o.source && <p><b className="font-medium">Came from:</b> {o.source}</p>}
                      <p className="tabular-nums text-muted">
                        Subtotal {formatPrice(o.subtotal)}
                        {o.discount > 0 && ` · Discount −${formatPrice(o.discount)} (${o.coupon_code})`} · Shipping {o.shipping ? formatPrice(o.shipping) : "free"}
                      </p>
                      <a href={wa} target="_blank" rel="noopener noreferrer" className={`${btnGhost} mt-1 w-fit`}>
                        Message on WhatsApp
                      </a>
                    </div>
                    <div className="grid gap-3">
                      <form action={setOrderStatus} className="flex flex-wrap gap-1.5">
                        <input type="hidden" name="id" value={o.id} />
                        <input type="hidden" name="back" value="/admin/orders" />
                        {STATUSES.map((s) => (
                          <button key={s} name="status" value={s} disabled={o.status === s} className={`${btnGhost} capitalize disabled:border-ink disabled:bg-ink disabled:text-white`}>
                            {s}
                          </button>
                        ))}
                      </form>
                      <form action={saveOrderNote} className="grid gap-2">
                        <input type="hidden" name="id" value={o.id} />
                        <textarea name="notes" rows={2} defaultValue={o.notes ?? ""} placeholder="Private note (delivery, payment…)" className={area} />
                        <button className={`${btnGhost} w-fit`}>Save note</button>
                      </form>
                    </div>
                  </div>
                </details>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
