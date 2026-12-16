import { SkeletonBlock } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="space-y-6">
      <SkeletonBlock className="h-8 w-48" />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <SkeletonBlock className="h-72 w-full" />
        <SkeletonBlock className="h-72 w-full" />
      </div>
    </div>
  );
}
