"use client";

import { useEffect, useState } from "react";

function getRemaining(target: string) {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    total: diff,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function FlashSaleCountdown({
  endsAt,
  compact = false,
}: {
  endsAt: string;
  compact?: boolean;
}) {
  const [remaining, setRemaining] = useState(() => ({
    total: 1,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  }));

  useEffect(() => {
    const update = () => setRemaining(getRemaining(endsAt));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [endsAt]);

  if (remaining.total <= 0) {
    return <p className="text-sm font-semibold text-white">Sale ending now</p>;
  }

  const units = [
    ["Days", remaining.days],
    ["Hrs", remaining.hours],
    ["Min", remaining.minutes],
    ["Sec", remaining.seconds],
  ];

  return (
    <div
      className={`flex gap-2 ${compact ? "gap-1.5" : "gap-2"}`}
      aria-label="Flash sale countdown">
      {units.map(([label, value]) => (
        <div
          key={label}
          className={`min-w-[48px] rounded-xl border border-white/20 bg-white/10 px-2 py-2 text-center backdrop-blur ${
            compact ? "min-w-[42px] px-1.5 py-1.5" : ""
          }`}>
          <strong className="block font-serif text-lg leading-none sm:text-xl">
            {String(value).padStart(2, "0")}
          </strong>
          <span className="mt-1 block text-[8px] font-bold uppercase tracking-wider text-white/70">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
