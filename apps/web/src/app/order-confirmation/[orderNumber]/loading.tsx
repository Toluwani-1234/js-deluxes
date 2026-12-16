import { SkeletonBlock } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-[calc(100%-32px)] max-w-[720px] py-20 text-center sm:w-[calc(100%-48px)]">
      <SkeletonBlock className="mx-auto mb-6 h-6 w-52" />
      <SkeletonBlock className="mx-auto h-40 w-full" />
    </div>
  );
}
