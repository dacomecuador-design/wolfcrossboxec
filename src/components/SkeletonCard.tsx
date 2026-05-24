export function SkeletonKPI() {
  return (
    <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6 animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="w-6 h-6 rounded bg-[#2a2a2a]" />
        <div className="w-16 h-3 rounded bg-[#2a2a2a]" />
      </div>
      <div className="w-20 h-8 rounded bg-[#2a2a2a] mb-2" />
      <div className="w-32 h-3 rounded bg-[#2a2a2a]" />
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6 animate-pulse">
      <div className="w-40 h-5 rounded bg-[#2a2a2a] mb-1" />
      <div className="w-48 h-3 rounded bg-[#2a2a2a] mb-6" />
      <div className="flex items-end gap-3 h-[140px]">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full rounded-t-sm bg-[#2a2a2a]" style={{ height: `${40 + Math.random() * 100}px` }} />
            <div className="w-6 h-2 rounded bg-[#2a2a2a]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="bg-surface border border-[#2a2a2a] rounded-lg overflow-hidden animate-pulse">
      <div className="flex items-center gap-4 p-4 border-b border-[#2a2a2a]">
        <div className="w-8 h-8 rounded-full bg-[#2a2a2a]" />
        <div className="w-32 h-4 rounded bg-[#2a2a2a]" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 p-4 border-b border-[#2a2a2a]">
          <div className="w-7 h-7 rounded-full bg-[#2a2a2a]" />
          <div className="w-32 h-3 rounded bg-[#2a2a2a]" />
          <div className="w-20 h-3 rounded bg-[#2a2a2a]" />
          <div className="w-24 h-3 rounded bg-[#2a2a2a] ml-auto" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonQuickActions() {
  return (
    <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6 animate-pulse">
      <div className="w-32 h-5 rounded bg-[#2a2a2a] mb-4" />
      <div className="grid grid-cols-2 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg bg-[#2a2a2a]">
            <div className="w-6 h-6 rounded bg-[#1a1a1a]" />
            <div className="w-16 h-3 rounded bg-[#1a1a1a]" />
          </div>
        ))}
      </div>
    </div>
  );
}
