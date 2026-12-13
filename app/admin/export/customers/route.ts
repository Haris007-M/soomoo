import { requireAdmin } from "../../../lib/supabase/auth";

// Download the customer list as a spreadsheet file (CSV). Admin only.
// Cells that start with = + - @ are prefixed so a spreadsheet never runs them as a formula.
const cell = (v: unknown) => {
  let t = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
  return `"${t.replace(/"/g, '""')}"`;
};

export async function GET() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("orders").select("order_no,customer_name,phone,city,address,total,status,coupon_code,source,created_at").order("created_at", { ascending: false }).limit(10000);
  const head = ["Order", "Name", "Phone", "City", "Address", "Total (PKR)", "Status", "Coupon", "Came from", "Date"];
  const rows = (data ?? []).map((o) => [o.order_no, o.customer_name, o.phone, o.city, o.address, o.total, o.status, o.coupon_code, o.source, o.created_at]);
  const csv = [head, ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
  return new Response("﻿" + csv, {
    headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": 'attachment; filename="soomoo-customers.csv"', "cache-control": "no-store" },
  });
}
