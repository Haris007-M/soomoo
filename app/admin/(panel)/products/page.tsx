import Link from "next/link";
import { requireAdmin } from "../../../lib/supabase/auth";
import { formatPrice } from "../../../lib/money";
import ConfirmButton from "../../ConfirmButton";
import { btn, btnDanger, btnGhost, Card, Flash, Pill, Title } from "../../_ui";
import { deleteProduct, importStarter, setProductActive } from "./actions";

// The admin reads the signed-in session and live data on every visit, so it is allowed to block (not an instant-navigation page).
export const instant = false;

export const metadata = { title: "Products" };

export default async function Products({ searchParams }: PageProps<"/admin/products">) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("products").select("id,slug,name,category,price,images,is_active,in_stock,is_new,sort").order("sort", { ascending: true }).order("created_at", { ascending: true });
  const rows = data ?? [];

  return (
    <>
      <Title
        title="Products"
        sub="Everything customers can buy. Changes show in the shop within seconds."
        action={
          <Link href="/admin/products/new" className={btn}>
            + New product
          </Link>
        }
      />
      <Flash ok={typeof sp.ok === "string" ? sp.ok : undefined} error={typeof sp.error === "string" ? sp.error : undefined} />

      {rows.length === 0 && (
        <Card title="Your shop is still using the built-in starter catalogue" className="mb-5">
          <p className="mb-4 text-sm text-muted">Copy the 17 starter products into the database so you can edit prices, photos and stock here. Nothing changes on the site until you do.</p>
          <form action={importStarter}>
            <button className={btn}>Import the starter catalogue</button>
          </form>
        </Card>
      )}

      {rows.length > 0 && (
        <div className="overflow-x-auto glass-panel rounded-3xl">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line text-xs text-muted">
              <tr>
                <th className="p-3 font-medium">Product</th>
                <th className="p-3 font-medium">Category</th>
                <th className="p-3 text-right font-medium">Price</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3" />
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.id} className="border-b border-line last:border-0">
                  <td className="p-3">
                    <Link href={`/admin/products/${p.id}`} className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {p.images[0] ? <img src={p.images[0]} alt="" className="h-12 w-9 rounded-md bg-sand object-cover object-top" /> : <span className="h-12 w-9 rounded-md bg-sand" />}
                      <span className="font-medium">{p.name}</span>
                    </Link>
                  </td>
                  <td className="p-3 capitalize">{p.category}</td>
                  <td className="p-3 text-right tabular-nums">{formatPrice(p.price)}</td>
                  <td className="p-3">
                    <span className="flex flex-wrap gap-1">
                      <Pill tone={p.is_active ? "green" : "grey"}>{p.is_active ? "Visible" : "Hidden"}</Pill>
                      {!p.in_stock && <Pill tone="red">Sold out</Pill>}
                      {p.is_new && <Pill tone="blue">New</Pill>}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className="flex justify-end gap-1.5">
                      <Link href={`/admin/products/${p.id}`} className={btnGhost}>
                        Edit
                      </Link>
                      <form action={setProductActive}>
                        <input type="hidden" name="id" value={p.id} />
                        <input type="hidden" name="to" value={p.is_active ? "0" : "1"} />
                        <button className={btnGhost}>{p.is_active ? "Hide" : "Show"}</button>
                      </form>
                      <form action={deleteProduct}>
                        <input type="hidden" name="id" value={p.id} />
                        <ConfirmButton className={btnDanger} label={`Delete ${p.name}`} message={`Delete ${p.name} for good? This cannot be undone. (Use Hide to keep it but remove it from the shop.)`}>
                          Delete
                        </ConfirmButton>
                      </form>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
