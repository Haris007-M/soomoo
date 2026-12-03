"use client";

import { useState } from "react";

// Contact form. Nothing is sent yet: the store isn't live.
const field = "rounded-2xl border-0 bg-white px-4 py-[13px] text-base text-ink outline-none";

export default function ContactForm() {
  const [msg, setMsg] = useState("");
  return (
    <form
      className="grid gap-3 rounded-[1.75rem] border border-line bg-white/60 p-[clamp(22px,3vw,36px)]"
      onSubmit={(e) => {
        e.preventDefault();
        setMsg("Thanks. The form goes live with the store launch, so nothing was sent yet.");
      }}
    >
      <label className="grid gap-1.5 text-sm text-muted">
        Name
        <input name="name" autoComplete="name" required className={field} />
      </label>
      <label className="grid gap-1.5 text-sm text-muted">
        Email
        <input name="email" type="email" autoComplete="email" required className={field} />
      </label>
      <label className="grid gap-1.5 text-sm text-muted">
        Topic
        <select name="topic" className={field}>
          <option>Order</option>
          <option>Returns</option>
          <option>Sizing</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="grid gap-1.5 text-sm text-muted">
        Message
        <textarea name="msg" required className={`${field} min-h-[130px] resize-y`} />
      </label>
      <button className="flex h-[52px] items-center justify-between rounded-full bg-ink px-[26px] text-[0.95rem] text-white">
        Send <span aria-hidden="true">→</span>
      </button>
      <p className="min-h-[1.2em] text-sm text-muted" aria-live="polite">
        {msg}
      </p>
    </form>
  );
}
