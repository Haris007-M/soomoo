import { requireAdmin } from "../../../lib/supabase/auth";
import ConfirmButton from "../../ConfirmButton";
import { btn, btnDanger, btnGhost, Card, dateOnly, Field, Flash, input, nowMs, Pill, Title } from "../../_ui";
import { createAnnouncement, deleteAnnouncement, setAnnouncementActive } from "./actions";

// The admin reads the signed-in session and live data on every visit, so it is allowed to block (not an instant-navigation page).
export const instant = false;

export const metadata = { title: "Announcements" };

export default async function Announcements({ searchParams }: PageProps<"/admin/announcements">) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("announcements").select("*").order("created_at", { ascending: false });
  const rows = data ?? [];
  const now = nowMs();

  return (
    <>
      <Title title="Announcements" sub="A strip at the top of every page, or a pop-up shown once per visit. The site shows one bar and one pop-up at a time. If several are live, the newest one wins." />
      <Flash ok={typeof sp.ok === "string" ? sp.ok : undefined} error={typeof sp.error === "string" ? sp.error : undefined} />

      <Card title="New announcement" className="mb-6">
        <form action={createAnnouncement} className="grid gap-4 sm:grid-cols-2">
          <Field label="Show as">
            <select name="kind" className={input} defaultValue="bar">
              <option value="bar">Top bar</option>
              <option value="popup">Pop-up (once per visit)</option>
            </select>
          </Field>
          <Field label="Message" hint="Keep it short. Example: Get your discount code on our WhatsApp channel. If you write a code (Use code WELCOME10), it must be a live coupon.">
            <input name="message" required maxLength={200} className={input} />
          </Field>
          <Field label="Button links to" hint="Pick the WhatsApp channel to send people there to collect the code.">
            <select name="link_to" className={input} defaultValue="">
              <option value="">No button, or my own link below</option>
              <option value="channel">WhatsApp channel</option>
              <option value="shop">Shop</option>
              <option value="bag">Bag</option>
            </select>
          </Field>
          <Field label="Own link (only if you picked none above)" hint="/shop/coats or https://…">
            <input name="link_url" className={input} />
          </Field>
          <Field label="Button text" hint="Leave empty for the default, for example Join the channel">
            <input name="link_label" maxLength={40} className={input} />
          </Field>
          <Field label="Start on (optional)">
            <input name="starts" type="date" className={input} />
          </Field>
          <Field label="End on (optional)">
            <input name="ends" type="date" className={input} />
          </Field>
          <div>
            <button className={btn}>Publish</button>
          </div>
        </form>
      </Card>

      {rows.length === 0 ? (
        <p className="text-sm text-muted">No announcements yet.</p>
      ) : (
        <ul className="grid gap-3">
          {rows.map((a) => {
            const ended = a.ends_at && new Date(a.ends_at).getTime() < now;
            const waiting = a.starts_at && new Date(a.starts_at).getTime() > now;
            return (
              <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 glass-panel rounded-3xl p-4">
                <div className="min-w-0">
                  <p className="font-medium">{a.message}</p>
                  <p className="mt-1 text-xs text-muted">
                    {a.kind === "bar" ? "Top bar" : "Pop-up"}
                    {a.link_url && ` · ${a.link_label} → ${a.link_url === "@channel" ? "WhatsApp channel" : a.link_url}`}
                    {a.starts_at && ` · from ${dateOnly(a.starts_at)}`}
                    {a.ends_at && ` · until ${dateOnly(a.ends_at)}`}
                  </p>
                </div>
                <span className="flex items-center gap-1.5">
                  {!a.is_active ? <Pill>Off</Pill> : ended ? <Pill tone="red">Ended</Pill> : waiting ? <Pill tone="amber">Scheduled</Pill> : <Pill tone="green">Live</Pill>}
                  <form action={setAnnouncementActive}>
                    <input type="hidden" name="id" value={a.id} />
                    <input type="hidden" name="to" value={a.is_active ? "0" : "1"} />
                    <button className={btnGhost}>{a.is_active ? "Turn off" : "Turn on"}</button>
                  </form>
                  <form action={deleteAnnouncement}>
                    <input type="hidden" name="id" value={a.id} />
                    <ConfirmButton className={btnDanger} message="Delete this announcement?" label="Delete announcement">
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
