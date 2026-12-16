import { FormSkeleton, SkeletonBlock } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div>
      <SkeletonBlock className="mb-8 h-8 w-48" />
      <FormSkeleton />
    </div>
  );
}
