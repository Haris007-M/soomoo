// Placeholders shaped like the real content, so nothing jumps when it streams in.

export function GridSkeleton({ withHeader = false }: { withHeader?: boolean }) {
  return (
    <div aria-hidden="true" className="animate-pulse">
      {withHeader && (
        <div className="pt-[110px]">
          <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <div className="flex flex-col justify-end gap-3 py-2">
              <div className="h-16 w-64 rounded-2xl bg-sand md:h-24" />
              <div className="h-4 w-20 rounded bg-sand" />
            </div>
            <div className="min-h-[260px] rounded-[1.75rem] bg-sand" />
          </div>
          <div className="mb-[22px] mt-[26px] h-[42px] w-80 rounded-full bg-sand" />
        </div>
      )}
      <div className="mb-[22px] h-[42px] w-56 rounded-full bg-sand" />
      <div className="grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i}>
            <div className="aspect-[3/4] rounded-[1.5rem] bg-sand" />
            <div className="mt-3 h-4 w-2/3 rounded bg-sand" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProductSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="mb-6 h-4 w-48 rounded bg-sand" />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-2.5 lg:col-span-7">
          <div className="aspect-[3/4] rounded-[1.75rem] bg-sand" />
          <div className="aspect-[3/4] rounded-[1.75rem] bg-sand" />
        </div>
        <div className="space-y-4 lg:col-span-5">
          <div className="h-4 w-24 rounded bg-sand" />
          <div className="h-14 w-3/4 rounded-2xl bg-sand" />
          <div className="h-6 w-16 rounded bg-sand" />
          <div className="h-20 w-full rounded-2xl bg-sand" />
          <div className="h-14 w-full rounded-full bg-sand" />
        </div>
      </div>
    </div>
  );
}
