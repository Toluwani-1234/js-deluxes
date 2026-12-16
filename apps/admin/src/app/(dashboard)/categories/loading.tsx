import { TableSkeleton, SkeletonBlock } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div>
      <SkeletonBlock className="mb-8 h-9 w-56" />
      <TableSkeleton rows={6} />
    </div>
  );
}
