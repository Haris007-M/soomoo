import { requireAdmin } from "../../../lib/supabase/auth";
import ConfirmButton from "../../ConfirmButton";
import ImageUploader from "../../ImageUploader";
import { btn, btnDanger, btnGhost, Card, dateOnly, Field, Flash, input, nowMs, Pill, Title } from "../../_ui";
import { createBanner, deleteBanner, setBannerActive } from "./actions";

// The admin reads the signed-in session and live data on every visit, so it is allowed to block (not an instant-navigation page).
export const instant = false;

export const metadata = { title: "Banners" };

const PLACES: Record<string, string> = { home_banner: "Home page, between the sections", shop_top: "Top of the shop", bag_top: "Top of the bag page" };

export default async function Banners({ searchParams }: PageProps<"/admin/banners">) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("banners").select("*").order("created_at", { ascending: false });
  const rows = data ?? [];
  const now = nowMs();

  return (
    <>
      <Title title="Banners and ads" sub="Promo images shown on the site. One banner per spot is shown at a time (the newest live one). Wide photos around 2100 × 700 work best." />
      <Flash ok={typeof sp.ok === "string" ? sp.ok : undefined} error={typeof sp.error === "string" ? sp.error : undefined} />

      <Card title="New banner" className="mb-6">
        <form action={createBanner} className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Image">
              <ImageUploader name="image_url" max={1} />
            </Field>
          </div>
          <Field label="Where to show it">
            <select name="placement" className={input} defaultValue="home_banner">
              {Object.entries(PLACES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Headline on the image (optional)">
            <input name="title" maxLength={80} className={input} />
          </Field>
          <Field label="Link (optional)" hint="/shop/coats or https://…">
            <input name="link_url" className={input} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Start on">
              <input name="starts" type="date" className={input} />
            </Field>
            <Field label="End on">
              <input name="ends" type="date" className={input} />
            </Field>
          </div>
          <div>
            <button className={btn}>Add banner</button>
          </div>
        </form>
      </Card>

      {rows.length === 0 ? (
        <p className="text-sm text-muted">No banners yet.</p>
      ) : (
        <ul className="grid gap-3">
          {rows.map((b) => {
            const ended = b.ends_at && new Date(b.ends_at).getTime() < now;
            const waiting = b.starts_at && new Date(b.starts_at).getTime() > now;
            return (
              <li key={b.id} className="grid gap-3 glass-panel rounded-3xl p-3 sm:grid-cols-[220px_minmax(0,1fr)_auto] sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.image_url} alt="" className="aspect-[3/1] w-full rounded-xl bg-sand object-cover" />
                <div className="min-w-0 text-sm">
                  <p className="font-medium">{b.title || "No headline"}</p>
                  <p className="text-xs text-muted">
                    {PLACES[b.placement]}
                    {b.link_url && ` · ${b.link_url}`}
                    {b.ends_at && ` · until ${dateOnly(b.ends_at)}`}
                  </p>
                </div>
                <span className="flex flex-wrap items-center gap-1.5">
                  {!b.is_active ? <Pill>Off</Pill> : ended ? <Pill tone="red">Ended</Pill> : waiting ? <Pill tone="amber">Scheduled</Pill> : <Pill tone="green">Live</Pill>}
                  <form action={setBannerActive}>
                    <input type="hidden" name="id" value={b.id} />
                    <input type="hidden" name="to" value={b.is_active ? "0" : "1"} />
                    <button className={btnGhost}>{b.is_active ? "Turn off" : "Turn on"}</button>
                  </form>
                  <form action={deleteBanner}>
                    <input type="hidden" name="id" value={b.id} />
                    <ConfirmButton className={btnDanger} message="Delete this banner?" label="Delete banner">
                      Delete
                    </ConfirmButton>
                  </form>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
