import { hasServiceKey } from "../../lib/supabase/env";
import { serviceClient } from "../../lib/supabase/admin";

// Receives the page-view and add-to-bag beacons. Quietly does nothing until Supabase is connected.
const TYPES = new Set(["page_view", "add_to_bag"]);
const text = (v: unknown, max: number) => (typeof v === "string" && v ? v.slice(0, max) : null);

export async function POST(request: Request) {
  try {
    if (!hasServiceKey()) return new Response(null, { status: 204 });
    if (/bot|crawl|spider|preview|headless/i.test(request.headers.get("user-agent") ?? "")) return new Response(null, { status: 204 });
    const raw = await request.text();
    if (raw.length > 2000) return new Response(null, { status: 413 });
    const b = JSON.parse(raw) as Record<string, unknown>;
    if (typeof b.type !== "string" || !TYPES.has(b.type)) return new Response(null, { status: 400 });
    const path = text(b.path, 200);
    if (path?.startsWith("/admin")) return new Response(null, { status: 204 });

    await serviceClient().from("events").insert({
      type: b.type,
      path,
      product_slug: text(b.product, 100),
      session_id: text(b.sid, 64),
      source: text(b.source, 60),
    });
  } catch {
    /* tracking must never fail loudly */
  }
  return new Response(null, { status: 204 });
}
