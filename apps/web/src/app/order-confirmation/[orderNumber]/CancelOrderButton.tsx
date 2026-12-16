"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cancelOrder } from "@/app/checkout/actions";
import { useConfirm } from "@/components/ConfirmDialog";

export function CancelOrderButton({
  orderNumber,
  token,
}: {
  orderNumber: string;
  token: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const { confirm, ConfirmDialog } = useConfirm();

  async function handleCancel() {
    const ok = await confirm({
      title: "Cancel this order?",
      description: "This action cannot be undone.",
      confirmLabel: "Cancel order",
    });

    if (!ok) return;

    setBusy(true);

    try {
      await cancelOrder(orderNumber, token);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCancel}
        disabled={busy}
        className="rounded-full border border-red-200 px-4 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50">
        {busy ? "Cancelling…" : "Cancel order"}
      </button>

      {ConfirmDialog}
    </>
  );
}
