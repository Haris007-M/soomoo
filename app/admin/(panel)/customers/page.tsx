import Link from "next/link";
import { requireAdmin } from "../../../lib/supabase/auth";
import { formatPrice } from "../../../lib/money";
import { btnGhost, dateOnly, Title } from "../../_ui";

// The admin reads the signed-in session and live data on every visit, so it is allowed to block (not an instant-navigation page).
export const instant = false;

export const metadata = { title: "Customers" };

// People who have ordered, grouped by phone number, so repeat customers are easy to spot.
export default async function Customers() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("orders").select("customer_name,phone,city,total,status,source,created_at").order("created_at", { ascending: false }).limit(5000);

  const map = new Map<string, { name: string; phone: string; city: string; orders: number; spent: number; last: string; source: string | null }>();
  for (const o of data ?? []) {
    const key = String(o.phone).replace(/\D/g, "").replace(/^0/, "92");
    const c = map.get(key);
    if (!c) map.set(key, { name: o.customer_name, phone: o.phone, city: o.city, orders: 1, spent: o.status === "cancelled" ? 0 : o.total, last: o.created_at, source: o.source });
    else {
      c.orders += 1;
      if (o.status !== "cancelled") c.spent += o.total;
    }
  }
  const rows = [...map.entries()].sort((a, b) => b[1].spent - a[1].spent);

  return (
    <>
      <Title
        title="Customers"
        sub="Everyone who has ordered, best customers first."
        action={
          <Link href="/admin/export/customers" className={btnGhost}>
            Download CSV
          </Link>
        }
      />
      {rows.length === 0 ? (
        <p className="text-sm text-muted">No customers yet. They appear here after their first order.</p>
      ) : (
        <div className="overflow-x-auto glass-panel rounded-3xl">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-xs text-muted">
              <tr>
                <th className="p-3 font-medium">Customer</th>
                <th className="p-3 font-medium">City</th>
                <th className="p-3 text-right font-medium">Orders</th>
                <th className="p-3 text-right font-medium">Spent</th>
                <th className="p-3 font-medium">Last order</th>
                <th className="p-3 font-medium">Came from</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([k, c]) => (
                <tr key={k} className="border-b border-line last:border-0">
                  <td className="p-3">
                    <p className="font-medium">{c.name}</p>
                    <a href={`https://wa.me/${k}`} target="_blank" rel="noopener noreferrer" className="text-muted underline">
                      {c.phone}
                    </a>
                  </td>
                  <td className="p-3">{c.city}</td>
                  <td className="p-3 text-right tabular-nums">{c.orders}</td>
                  <td className="p-3 text-right tabular-nums">{formatPrice(c.spent)}</td>
                  <td className="p-3">{dateOnly(c.last)}</td>
                  <td className="p-3">{c.source ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
