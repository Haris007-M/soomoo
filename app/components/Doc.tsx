import type { ReactNode } from "react";

// Shared layout for the help and legal pages.

export function PageHead({ title, em, sub }: { title: string; em?: string; sub?: ReactNode }) {
  return (
    <div className="reveal mb-7 flex flex-wrap items-end justify-between gap-5">
      <h1 className="font-serif text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.88] tracking-[-0.02em]">
        {title}
        {em && (
          <>
            <br />
            <em>{em}</em>
          </>
        )}
      </h1>
      {sub && <p className="max-w-[20em] text-muted">{sub}</p>}
    </div>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="mb-7 rounded-[18px] border border-line bg-white/60 px-[18px] py-3.5 text-[0.88rem] text-muted">{children}</p>;
}

export type DocSection = { id: string; title: string; body: ReactNode };

// A sticky contents list beside the text. On small screens the list wraps above it.
export function Doc({ sections }: { sections: DocSection[] }) {
  return (
    <div className="grid items-start gap-[clamp(24px,5vw,72px)] lg:grid-cols-[240px_minmax(0,1fr)]">
      <nav aria-label="On this page" className="flex flex-wrap gap-1 text-[0.9rem] lg:sticky lg:top-[110px] lg:grid">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="rounded-full px-3.5 py-2 text-muted transition-colors hover:bg-ink/5 hover:text-ink">
            {s.title}
          </a>
        ))}
      </nav>
      <article className="doc max-w-[720px]">
        {sections.map((s) => (
          <section key={s.id}>
            <h2 id={s.id}>{s.title}</h2>
            {s.body}
          </section>
        ))}
      </article>
    </div>
  );
}
