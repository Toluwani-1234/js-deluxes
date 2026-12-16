export function SkeletonBlock({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-xl bg-sand ${className}`} />;
}

export function StatCardsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonBlock key={i} className="h-24 w-full" />
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <SkeletonBlock className="h-10 w-full rounded-none" />
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 border-t border-line px-5 py-4">
          <SkeletonBlock className="h-10 w-10 shrink-0" />
          <SkeletonBlock className="h-4 w-full" />
        </div>
      ))}
    </div>
  );
}

export function FormSkeleton() {
  return (
    <div className="max-w-2xl space-y-4">
      <SkeletonBlock className="h-4 w-24" />
      <SkeletonBlock className="h-11 w-full" />
      <SkeletonBlock className="h-4 w-24" />
      <SkeletonBlock className="h-11 w-full" />
      <SkeletonBlock className="h-32 w-full" />
    </div>
  );
}
