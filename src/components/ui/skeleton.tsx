export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded bg-sand ${className}`}
      aria-hidden
    />
  );
}

export function SkeletonBars({
  count = 3,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  const widths = ["w-3/4", "w-full", "w-5/6", "w-2/3", "w-4/5"];
  return (
    <div className={`space-y-3 ${className}`} aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton
          key={i}
          className={`h-4 ${widths[i % widths.length]}`}
        />
      ))}
    </div>
  );
}
