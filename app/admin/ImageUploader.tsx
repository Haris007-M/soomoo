"use client";

import { useState } from "react";
import { browserClient } from "../lib/supabase/browser";

// Photo picker for the admin. Uploads straight to Supabase Storage (bucket "product-images")
// and keeps the list of URLs in a hidden field so the surrounding form saves it.
// Pasting an existing URL or a /images/... path works too.
export default function ImageUploader({ name, initial = [], max = 8 }: { name: string; initial?: string[]; max?: number }) {
  const [urls, setUrls] = useState<string[]>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [paste, setPaste] = useState("");

  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    setError("");
    try {
      const supabase = browserClient();
      const added: string[] = [];
      for (const file of Array.from(files).slice(0, max - urls.length)) {
        if (!file.type.startsWith("image/")) throw new Error(`${file.name} is not an image.`);
        if (file.size > 6 * 1024 * 1024) throw new Error(`${file.name} is over 6 MB. Please shrink it first.`);
        const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
        const path = `${crypto.randomUUID()}.${ext}`;
        const { error: err } = await supabase.storage.from("product-images").upload(path, file, { cacheControl: "31536000", contentType: file.type });
        if (err) throw new Error(err.message);
        added.push(supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl);
      }
      setUrls((u) => [...u, ...added].slice(0, max));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  };

  const move = (i: number, by: number) =>
    setUrls((u) => {
      const j = i + by;
      if (j < 0 || j >= u.length) return u;
      const c = [...u];
      [c[i], c[j]] = [c[j], c[i]];
      return c;
    });

  return (
    <div className="grid gap-3">
      <input type="hidden" name={name} value={urls.join("\n")} />
      {urls.length > 0 && (
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {urls.map((u, i) => (
            <li key={u + i} className="grid gap-1.5 rounded-xl border border-line bg-white p-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={u} alt="" className="aspect-[3/4] w-full rounded-lg bg-sand object-cover object-top" />
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted">{i === 0 ? "Main" : `#${i + 1}`}</span>
                <span className="flex gap-1">
                  <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move earlier" className="h-7 w-7 rounded-md border border-line disabled:opacity-30">
                    ←
                  </button>
                  <button type="button" onClick={() => move(i, 1)} disabled={i === urls.length - 1} aria-label="Move later" className="h-7 w-7 rounded-md border border-line disabled:opacity-30">
                    →
                  </button>
                  <button type="button" onClick={() => setUrls((x) => x.filter((_, k) => k !== i))} aria-label="Remove photo" className="h-7 w-7 rounded-md border border-[#e3b8ae] text-[#a2412f]">
                    ✕
                  </button>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
      {urls.length < max && (
        <div className="grid gap-2">
          <label className="inline-flex h-11 w-fit cursor-pointer items-center rounded-full border border-dashed border-ink/40 bg-white px-5 text-sm hover:border-ink">
            {busy ? "Uploading…" : "Upload photos"}
            <input type="file" accept="image/*" multiple={max > 1} disabled={busy} className="sr-only" onChange={(e) => { void upload(e.target.files); e.target.value = ""; }} />
          </label>
          <div className="flex gap-2">
            <input value={paste} onChange={(e) => setPaste(e.target.value)} placeholder="…or paste an image link" aria-label="Image link" className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-white px-3 text-sm outline-none focus:border-ink" />
            <button
              type="button"
              className="h-10 rounded-full border border-line bg-white px-4 text-sm hover:border-ink"
              onClick={() => {
                const v = paste.trim();
                if (v.startsWith("http") || v.startsWith("/")) {
                  setUrls((u) => [...u, v].slice(0, max));
                  setPaste("");
                }
              }}
            >
              Add
            </button>
          </div>
        </div>
      )}
      {error && <p className="text-sm text-[#a2412f]">{error}</p>}
    </div>
  );
}
