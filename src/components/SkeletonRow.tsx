export function SkeletonRow({ count = 3 }: { count?: number }) {
  return (
    <div className="flex gap-3.5 overflow-x-hidden px-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="min-w-[260px] max-w-[260px] rounded-[18px] overflow-hidden border border-line/70">
          <div className="h-40 skeleton" />
          <div className="p-3 flex flex-col gap-2">
            <div className="h-3.5 w-3/4 rounded skeleton" />
            <div className="h-3 w-1/2 rounded skeleton" />
            <div className="h-3 w-full rounded skeleton" />
            <div className="h-8 w-full rounded-full skeleton mt-1" />
          </div>
        </div>
      ))}
    </div>
  );
}
