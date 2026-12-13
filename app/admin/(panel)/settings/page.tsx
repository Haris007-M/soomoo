import { requireAdmin } from "../../../lib/supabase/auth";
import { area, btn, Card, Field, Flash, input, Title } from "../../_ui";
import { saveSocials, saveWelcome } from "./actions";

// The admin reads the signed-in session and live data on every visit, so it is allowed to block (not an instant-navigation page).
export const instant = false;

export const metadata = { title: "Settings" };

const SOCIALS = [
  { key: "instagram", label: "Instagram", ph: "https://instagram.com/soomoo" },
  { key: "tiktok", label: "TikTok", ph: "https://tiktok.com/@soomoo" },
  { key: "facebook", label: "Facebook", ph: "https://facebook.com/soomoo" },
  { key: "youtube", label: "YouTube", ph: "https://youtube.com/@soomoo" },
  { key: "whatsapp_channel", label: "WhatsApp channel", ph: "https://whatsapp.com/channel/…" },
] as const;

export default async function Settings({ searchParams }: PageProps<"/admin/settings">) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("site_settings").select("key,value").in("key", ["socials", "whatsapp"]);
  const socials = (data?.find((r) => r.key === "socials")?.value ?? {}) as Record<string, string>;
  const wa = (data?.find((r) => r.key === "whatsapp")?.value ?? {}) as { greeting?: string; code?: string };
  const channel = socials.whatsapp_channel || "(your channel link)";
  const draft = `Welcome to soomoo! 🧥\nThanks for messaging us. Here is ${wa.code ? `code ${wa.code} for your first order` : "a discount for your first order"}.\nJoin our WhatsApp channel for new drops and offers: ${channel}\nTell us what you're looking for and we'll help.`;

  return (
    <>
      <Title title="Settings" sub="Editable details that show across the site." />
      <Flash ok={typeof sp.ok === "string" ? sp.ok : undefined} error={typeof sp.error === "string" ? sp.error : undefined} />

      <Card title="Social links" className="mb-6">
        <form action={saveSocials} className="grid gap-4 sm:grid-cols-2">
          {SOCIALS.map((s) => (
            <Field key={s.key} label={s.label}>
              <input name={s.key} type="url" defaultValue={socials[s.key] ?? ""} placeholder={s.ph} className={input} />
            </Field>
          ))}
          <div className="flex items-end">
            <button className={btn}>Save links</button>
          </div>
        </form>
        <p className="mt-3 text-xs text-muted">Only the links you fill in appear in the footer. Leave one empty to hide it.</p>
      </Card>

      <Card title="WhatsApp welcome message">
        <p className="mb-4 text-sm text-muted">
          Customers who message you for the first time should get this automatically. In the WhatsApp Business app, open Tools → Greeting message, switch it on and paste the text. Create the matching code on the Coupons page. WhatsApp Business only lets you attach an image in a Quick reply or a Catalog, so send your welcome image there if you want it.
        </p>
        <form action={saveWelcome} className="grid gap-4">
          <Field label="Welcome code" hint="Must match a live coupon, for example WELCOME10">
            <input name="code" defaultValue={wa.code ?? ""} className={`${input} max-w-xs uppercase`} />
          </Field>
          <Field label="Greeting text" hint="Leave empty to use the suggested text below.">
            <textarea name="greeting" rows={6} defaultValue={wa.greeting ?? ""} placeholder={draft} className={area} />
          </Field>
          <div className="flex flex-wrap items-center gap-3">
            <button className={btn}>Save</button>
            <span className="text-xs text-muted">Copy it from the box above, or use the suggestion when it is empty.</span>
          </div>
        </form>
        <details className="mt-4 text-sm">
          <summary className="cursor-pointer underline">Suggested text</summary>
          <pre className="mt-2 whitespace-pre-wrap rounded-xl bg-white p-3 text-[0.85rem]">{draft}</pre>
        </details>
      </Card>
    </>
  );
}
