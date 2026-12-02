import { Skeleton, SkeletonBars } from "@/components/ui/skeleton";

export default function PortalLoading() {
  return (
    <div aria-busy="true" aria-label="Loading portal">
      <Skeleton className="h-9 w-48" />
      <Skeleton className="mt-3 h-4 w-72" />
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-line bg-white p-5">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="mt-3 h-8 w-12" />
        </div>
        <div className="rounded-xl border border-line bg-white p-5">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="mt-3 h-8 w-12" />
        </div>
        <div className="rounded-xl border border-line bg-white p-5">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="mt-3 h-8 w-12" />
        </div>
      </div>
      <div className="mt-10 rounded-xl border border-line bg-white p-5">
        <SkeletonBars count={4} />
      </div>
    </div>
  );
}
