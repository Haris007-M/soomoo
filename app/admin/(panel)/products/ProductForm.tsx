import ImageUploader from "../../ImageUploader";
import { BRAND } from "../../../lib/brand";
import { formatPrice } from "../../../lib/money";
import { area, btn, Card, Field, input } from "../../_ui";
import { saveProduct } from "./actions";

export type ProductRow = {
  id: string;
  slug: string;
  name: string;
  category: string;
  gender: string;
  price: number;
  colors: { name: string; hex: string }[];
  sizes: string[];
  images: string[];
  description: string;
  details: string[];
  is_new: boolean;
  in_stock: boolean;
  is_active: boolean;
  sort: number;
};

export default function ProductForm({ p }: { p?: ProductRow }) {
  const check = "h-4 w-4 accent-ink";
  return (
    <form action={saveProduct} className="grid gap-4">
      {p && <input type="hidden" name="id" value={p.id} />}
      <Card title="Basics">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name">
            <input name="name" required defaultValue={p?.name} className={input} />
          </Field>
          <Field label="Web address (slug)" hint="Leave empty to make it from the name. Changing it breaks old links.">
            <input name="slug" defaultValue={p?.slug} placeholder="camel-wool-overcoat" className={input} />
          </Field>
          <Field label="Category">
            <select name="category" defaultValue={p?.category ?? "jackets"} className={input}>
              <option value="coats">Coats</option>
              <option value="jackets">Jackets</option>
              <option value="hoodies">Hoodies</option>
            </select>
          </Field>
          <Field label="For">
            <select name="gender" defaultValue={p?.gender ?? "men"} className={input}>
              <option value="men">Men</option>
              <option value="unisex">Unisex</option>
              <option value="women">Women</option>
            </select>
          </Field>
          <Field label="Price (PKR)" hint={`Whole rupees, from ${formatPrice(BRAND.store.priceMin)} to ${formatPrice(BRAND.store.priceMax)}.`}>
            <input name="price" type="number" min={BRAND.store.priceMin} max={BRAND.store.priceMax} step={50} required defaultValue={p?.price} className={input} />
          </Field>
          <Field label="Sort order" hint="Smaller numbers show first.">
            <input name="sort" type="number" defaultValue={p?.sort ?? 0} className={input} />
          </Field>
        </div>
      </Card>

      <Card title="Photos">
        <ImageUploader name="images" initial={p?.images ?? []} />
        <p className="mt-2 text-xs text-muted">The first photo is the main one. The second shows on hover in the shop.</p>
      </Card>

      <Card title="Colours and sizes">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Colours" hint="One per line: name, then its colour code. Example: Camel #b38c62">
            <textarea name="colors" rows={4} required defaultValue={p?.colors.map((c) => `${c.name} ${c.hex}`).join("\n")} className={area} />
          </Field>
          <Field label="Sizes" hint="Separated by commas. Example: S, M, L, XL">
            <input name="sizes" required defaultValue={p?.sizes.join(", ")} className={input} />
          </Field>
        </div>
      </Card>

      <Card title="Description">
        <div className="grid gap-4">
          <Field label="Short description">
            <textarea name="description" rows={3} defaultValue={p?.description} className={area} />
          </Field>
          <Field label="Details" hint="One bullet per line. Example: Wool blend">
            <textarea name="details" rows={4} defaultValue={p?.details.join("\n")} className={area} />
          </Field>
        </div>
      </Card>

      <Card title="Visibility">
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" name="is_active" defaultChecked={p?.is_active ?? true} className={check} /> Visible in the shop
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="in_stock" defaultChecked={p?.in_stock ?? true} className={check} /> In stock
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="is_new" defaultChecked={p?.is_new ?? false} className={check} /> Show the “New” tag
          </label>
        </div>
      </Card>

      <div className="flex gap-3">
        <button className={btn}>{p ? "Save changes" : "Add product"}</button>
      </div>
    </form>
  );
}
