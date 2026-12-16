export default function Loading() {
  return (
    <div className="mx-auto w-[calc(100%-32px)] max-w-[1180px] animate-pulse py-16">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="aspect-[4/5] rounded-2xl bg-sand" />
        <div className="space-y-4">
          <div className="h-6 w-2/3 rounded bg-sand" />
          <div className="h-4 w-1/3 rounded bg-sand" />
          <div className="h-24 w-full rounded bg-sand" />
        </div>
      </div>
    </div>
  );
}
