import {
  StatCardsSkeleton,
  TableSkeleton,
  SkeletonBlock,
} from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="space-y-8">
      <SkeletonBlock className="h-9 w-64" />
      <StatCardsSkeleton count={4} />
      <TableSkeleton rows={6} />
    </div>
  );
}
