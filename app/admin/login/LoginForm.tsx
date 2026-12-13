"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { signIn } from "./actions";

const field =
  "h-12 w-full rounded-full border-0 bg-white/75 px-5 text-[0.95rem] outline-none ring-0 placeholder:text-muted/70 focus:outline-none focus:ring-0";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className="group mt-1 flex h-12 w-full items-center justify-center gap-3 rounded-full bg-ink text-[0.95rem] font-medium text-white transition hover:bg-black disabled:opacity-70"
    >
      {pending ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
          Signing in
        </>
      ) : (
        <>
          Sign in <span aria-hidden="true" className="transition group-hover:translate-x-0.5">→</span>
        </>
      )}
    </button>
  );
}

export default function LoginForm({ error }: { error: string }) {
  const [show, setShow] = useState(false);
  const [caps, setCaps] = useState(false);

  return (
    <form action={signIn} className="grid gap-3">
      {error && (
        <p role="alert" className="rounded-2xl border border-[#e3b8ae] bg-[#fbeeea]/90 px-4 py-2.5 text-sm text-[#a2412f]">
          {error}
        </p>
      )}

      <input
        name="email"
        type="email"
        required
        autoFocus
        autoComplete="email"
        placeholder="Email"
        aria-label="Email"
        className={field}
      />

      <div className="relative">
        <input
          name="password"
          type={show ? "text" : "password"}
          required
          autoComplete="current-password"
          placeholder="Password"
          aria-label="Password"
          className={`${field} pr-16`}
          onKeyUp={(e) => setCaps(e.getModifierState("CapsLock"))}
          onBlur={() => setCaps(false)}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-pressed={show}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[0.8rem] text-muted hover:text-ink"
        >
          {show ? "Hide" : "Show"}
        </button>
      </div>

      <p className={`px-2 text-[0.78rem] text-[#a2412f] transition-opacity ${caps ? "opacity-100" : "opacity-0"}`} aria-live="polite">
        Caps Lock is on
      </p>

      <Submit />
    </form>
  );
}
