import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "../../../../lib/supabase/auth";
import { Flash, Title } from "../../../_ui";
import ProductForm, { type ProductRow } from "../ProductForm";

// The admin reads the signed-in session and live data on every visit, so it is allowed to block (not an instant-navigation page).
export const instant = false;

export const metadata = { title: "Edit product" };

export default async function EditProduct({ params, searchParams }: PageProps<"/admin/products/[id]">) {
  const { id } = await params;
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("products").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  return (
    <>
      <Title
        title={data.name}
        action={
          <span className="flex gap-4 text-sm">
            <Link href={`/product/${data.slug}`} target="_blank" className="underline">
              View in shop
            </Link>
            <Link href="/admin/products" className="underline">
              ← All products
            </Link>
          </span>
        }
      />
      <Flash error={typeof sp.error === "string" ? sp.error : undefined} />
      <ProductForm p={data as ProductRow} />
    </>
  );
}
