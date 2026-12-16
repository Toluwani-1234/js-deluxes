"use client";

import { useRouter } from "next/navigation";
import { updateOrderStatus } from "@/actions/settings";
import { useConfirm } from "@/components/ConfirmDialog";
import type { OrderStatus } from "@js-deluxe/database";

const STATUSES: OrderStatus[] = [
  "PENDING",
  "PAID",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

export function OrderStatusSelect({
  orderId,
  status,
}: {
  orderId: string;
  status: OrderStatus;
}) {
  const router = useRouter();
  const { confirm, ConfirmDialog } = useConfirm();

  async function handleChange(next: OrderStatus) {
    if (next === "CANCELLED") {
      const ok = await confirm({
        title: "Cancel this order?",
        description:
          "The customer will need to be notified separately — this only updates the order's status.",
        confirmLabel: "Cancel order",
        danger: true,
      });
      if (!ok) return;
    }
    await updateOrderStatus(orderId, next);
    router.refresh();
  }

  return (
    <>
      <select
        defaultValue={status}
        onChange={(event) => handleChange(event.target.value as OrderStatus)}
        className="rounded-lg border border-line px-3 py-2 text-xs font-semibold">
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      {ConfirmDialog}
    </>
  );
}
