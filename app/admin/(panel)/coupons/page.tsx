import { requireAdmin } from "../../../lib/supabase/auth";
import { formatPrice } from "../../../lib/money";
import { SITE_URL } from "../../../lib/site";
import ConfirmButton from "../../ConfirmButton";
import { btn, btnDanger, btnGhost, Card, dateOnly, Field, Flash, input, nowMs, Pill, Title } from "../../_ui";
import { createCoupon, deleteCoupon, setCouponActive } from "./actions";

// The admin reads the signed-in session and live data on every visit, so it is allowed to block (not an instant-navigation page).
export const instant = false;

export const metadata = { title: "Coupons" };

export default async function Coupons({ searchParams }: PageProps<"/admin/coupons">) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("coupons").select("*").order("created_at", { ascending: false });
  const rows = data ?? [];
  const now = nowMs();

  return (
    <>
      <Title title="Coupons" sub="Discount codes customers type in the bag. Each use is counted, and a code stops working when it expires or runs out." />
      <Flash ok={typeof sp.ok === "string" ? sp.ok : undefined} error={typeof sp.error === "string" ? sp.error : undefined} />

      <Card title="New coupon" className="mb-6">
        <form action={createCoupon} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Code" hint="Letters and numbers. Example: WELCOME10">
            <input name="code" required maxLength={30} className={`${input} uppercase`} />
          </Field>
          <Field label="Type">
            <select name="kind" className={input} defaultValue="percent">
              <option value="percent">Percent off</option>
              <option value="fixed">Fixed amount off (PKR)</option>
            </select>
          </Field>
          <Field label="Value" hint="10 = 10% or Rs 10, depending on the type">
            <input name="value" type="number" min={1} required className={input} />
          </Field>
          <Field label="Minimum order (PKR)" hint="0 = no minimum">
            <input name="min_order" type="number" min={0} defaultValue={0} className={input} />
          </Field>
          <Field label="Total uses allowed" hint="Empty = unlimited">
            <input name="max_uses" type="number" min={1} className={input} />
          </Field>
          <Field label="Valid from" hint="Optional">
            <input name="starts" type="date" className={input} />
          </Field>
          <Field label="Expires on" hint="Optional. Valid through the end of that day.">
            <input name="expires" type="date" className={input} />
          </Field>
          <Field label="Note (only you see it)">
            <input name="note" className={input} placeholder="Welcome message code" />
          </Field>
          <div className="flex items-end">
            <button className={btn}>Create coupon</button>
          </div>
        </form>
      </Card>

      {rows.length === 0 ? (
        <p className="text-sm text-muted">No coupons yet.</p>
      ) : (
        <div className="overflow-x-auto glass-panel rounded-3xl">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-xs text-muted">
              <tr>
                <th className="p-3 font-medium">Code</th>
                <th className="p-3 font-medium">Discount</th>
                <th className="p-3 font-medium">Used</th>
                <th className="p-3 font-medium">Valid</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3" />
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => {
                const expired = c.expires_at && new Date(c.expires_at).getTime() < now;
                const full = c.max_uses !== null && c.used_count >= c.max_uses;
                return (
                  <tr key={c.id} className="border-b border-line last:border-0">
                    <td className="p-3">
                      <p className="font-mono font-medium">{c.code}</p>
                      <p className="select-all text-[0.7rem] text-muted">Share link: {SITE_URL}/shop?code={c.code}</p>
                      {c.note && <p className="text-xs text-muted">{c.note}</p>}
                    </td>
                    <td className="p-3">
                      {c.kind === "percent" ? `${c.value}% off` : `${formatPrice(c.value)} off`}
                      {c.min_order > 0 && <p className="text-xs text-muted">over {formatPrice(c.min_order)}</p>}
                    </td>
                    <td className="p-3 tabular-nums">
                      {c.used_count}
                      {c.max_uses !== null && ` / ${c.max_uses}`}
                    </td>
                    <td className="p-3 text-xs text-muted">
                      {c.starts_at ? `from ${dateOnly(c.starts_at)}` : "now"}
                      <br />
                      {c.expires_at ? `to ${dateOnly(c.expires_at)}` : "no end"}
                    </td>
                    <td className="p-3">
                      {!c.is_active ? <Pill>Off</Pill> : expired ? <Pill tone="red">Expired</Pill> : full ? <Pill tone="amber">Used up</Pill> : <Pill tone="green">Live</Pill>}
                    </td>
                    <td className="p-3">
                      <span className="flex justify-end gap-1.5">
                        <form action={setCouponActive}>
                          <input type="hidden" name="id" value={c.id} />
                          <input type="hidden" name="to" value={c.is_active ? "0" : "1"} />
                          <button className={btnGhost}>{c.is_active ? "Turn off" : "Turn on"}</button>
                        </form>
                        <form action={deleteCoupon}>
                          <input type="hidden" name="id" value={c.id} />
                          <ConfirmButton className={btnDanger} label={`Delete ${c.code}`} message={`Delete the code ${c.code}? Existing orders keep their discount.`}>
                            Delete
                          </ConfirmButton>
                        </form>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
