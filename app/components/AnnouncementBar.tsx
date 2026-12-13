import Link from "next/link";
import { CHANNEL_TOKEN, getAnnouncements, getSocials } from "../lib/catalog";
import AnnouncementPopup from "./AnnouncementPopup";

export const BAR_HEIGHT = 36;

// The thin message strip fixed at the very top of the site, managed from the admin (Announcements).
export async function AnnouncementBar({ message, label, url }: { message: string; label: string | null; url: string | null }) {
  const internal = url?.startsWith("/");
  // The button never shrinks, so a long message is cut with … and the button stays visible.
  const cls = "shrink-0 whitespace-nowrap rounded-full bg-white/15 px-3 py-0.5 text-[0.75rem] font-medium hover:bg-white/25";
  const link = label && url ? (internal ? <Link href={url} className={cls}>{label} →</Link> : <a href={url} target="_blank" rel="noopener noreferrer" className={cls}>{label} →</a>) : null;
  return (
    <div className="fixed inset-x-0 top-0 z-[55] flex items-center justify-center gap-3 bg-ink px-4 text-[0.8rem] text-white" style={{ height: BAR_HEIGHT }}>
      <p className="min-w-0 truncate">{message}</p>
      {link}
    </div>
  );
}

// Everything announcement-related for the layout: the first live bar, and the first live pop-up.
export async function loadAnnouncements() {
  const [all, socials] = await Promise.all([getAnnouncements(), getSocials()]);
  // A button set to the WhatsApp channel uses the link saved in Settings. If that link was removed, the button is dropped.
  const target = (url: string | null) => (url === CHANNEL_TOKEN ? socials.whatsapp_channel || null : url);
  const bar = all.find((a) => a.kind === "bar") ?? null;
  const popup = all.find((a) => a.kind === "popup") ?? null;
  return {
    barHeight: bar ? BAR_HEIGHT : 0,
    bar: bar ? <AnnouncementBar message={bar.message} label={target(bar.link_url) ? bar.link_label : null} url={target(bar.link_url)} /> : null,
    popup: popup ? <AnnouncementPopup id={popup.id} message={popup.message} label={target(popup.link_url) ? popup.link_label : null} url={target(popup.link_url)} /> : null,
  };
}
