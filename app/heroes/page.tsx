import type { Metadata } from "next";
import { HEROES } from "../components/heroes/Heroes";

export const metadata: Metadata = { title: "Hero options" };

// Design review page: all five hero options, one after another.
export default function HeroesPage() {
  return (
    <div className="pb-24">
      <div className="mx-auto w-full max-w-[1400px] px-4 pb-4 pt-28 md:px-8">
        <p className="text-sm text-muted">Design review</p>
        <h1 className="font-serif text-5xl md:text-6xl">Pick a hero.</h1>
        <p className="mt-3 max-w-lg text-muted">
          Five options for the top of the home page. Tell me the number you like (or mix parts of two).
        </p>
        <nav className="mt-6 flex flex-wrap gap-2" aria-label="Hero options">
          {HEROES.map((h) => (
            <a key={h.id} href={`#hero-${h.id}`} className="rounded-full border border-line px-4 py-2 text-sm hover:border-ink">
              {h.id}. {h.name}
            </a>
          ))}
        </nav>
      </div>

      {HEROES.map(({ id, name, note, Component }) => (
        <div key={id} id={`hero-${id}`} className="scroll-mt-0 border-t border-line pt-6">
          <div className="mx-auto flex w-full max-w-[1400px] items-baseline gap-4 px-4 md:px-8">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-white">{id}</span>
            <div>
              <p className="font-medium">{name}</p>
              <p className="text-sm text-muted">{note}</p>
            </div>
          </div>
          <div className={id === 3 ? "mt-6" : "-mt-10"}>
            <Component preload={id === 1} />
          </div>
        </div>
      ))}
    </div>
  );
}
