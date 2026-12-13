import Link from "next/link";
import { Flash, Title } from "../../../_ui";
import ProductForm from "../ProductForm";

// The admin reads the signed-in session and live data on every visit, so it is allowed to block (not an instant-navigation page).
export const instant = false;

export const metadata = { title: "New product" };

export default async function NewProduct({ searchParams }: PageProps<"/admin/products/new">) {
  const sp = await searchParams;
  return (
    <>
      <Title title="New product" action={<Link href="/admin/products" className="text-sm underline">← All products</Link>} />
      <Flash error={typeof sp.error === "string" ? sp.error : undefined} />
      <ProductForm />
    </>
  );
}
