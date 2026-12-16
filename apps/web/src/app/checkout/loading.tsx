import { SkeletonBlock } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-16 sm:w-[calc(100%-48px)]">
      <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          <SkeletonBlock className="h-6 w-40" />
          <SkeletonBlock className="h-14 w-full" />
          <SkeletonBlock className="h-14 w-full" />
        </div>
        <SkeletonBlock className="h-80 w-full" />
      </div>
    </div>
  );
}
