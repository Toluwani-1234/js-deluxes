import { ProductGridSkeleton, SkeletonBlock } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div>
      <SkeletonBlock className="h-[70vh] w-full rounded-none" />
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-16 sm:w-[calc(100%-48px)]">
        <ProductGridSkeleton count={4} />
      </div>
    </div>
  );
}
