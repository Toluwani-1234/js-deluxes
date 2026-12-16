"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { restoreOrder } from "@/actions/settings";

export function OrderRestoreButton({ orderId }: { orderId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function handleRestore() {
    setBusy(true);
    try {
      await restoreOrder(orderId);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleRestore}
      disabled={busy}
      className="rounded-full border border-line px-3 py-2 text-xs font-semibold text-clay hover:bg-sand disabled:opacity-50">
      {busy ? "Restoring…" : "Restore"}
    </button>
  );
}
