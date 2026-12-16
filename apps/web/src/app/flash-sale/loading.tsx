import { ProductGridSkeleton, SkeletonBlock } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-16 sm:w-[calc(100%-48px)]">
      <SkeletonBlock className="mb-8 h-8 w-48" />
      <ProductGridSkeleton count={8} />
    </div>
  );
}
