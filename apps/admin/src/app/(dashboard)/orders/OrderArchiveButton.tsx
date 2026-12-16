// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { archiveOrder } from "@/actions/settings";

// export function OrderArchiveButton({ orderId }: { orderId: string }) {
//   const router = useRouter();
//   const [busy, setBusy] = useState(false);

//   async function handleArchive() {
//     if (
//       !window.confirm(
//         "Archive this order? It will disappear from the active orders list but remain in the database.",
//       )
//     )
//       return;
//     setBusy(true);
//     try {
//       await archiveOrder(orderId);
//       router.refresh();
//     } finally {
//       setBusy(false);
//     }
//   }

//   return (
//     <button
//       type="button"
//       onClick={handleArchive}
//       disabled={busy}
//       className="rounded-full border border-line px-3 py-2 text-xs font-semibold text-[#8a6473] hover:bg-sand disabled:opacity-50">
//       {busy ? "Archiving…" : "Archive"}
//     </button>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { archiveOrder } from "@/actions/settings";
import { useConfirm } from "@/components/ConfirmDialog";

export function OrderArchiveButton({ orderId }: { orderId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const { confirm, ConfirmDialog } = useConfirm();

  async function handleArchive() {
    const ok = await confirm({
      title: "Archive this order?",
      description:
        "It will disappear from the active orders list but remain in the database.",
      confirmLabel: "Archive",
    });
    if (!ok) return;
    setBusy(true);
    try {
      await archiveOrder(orderId);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleArchive}
        disabled={busy}
        className="rounded-full border border-line px-3 py-2 text-xs font-semibold text-[#8a6473] hover:bg-sand disabled:opacity-50">
        {busy ? "Archiving…" : "Archive"}
      </button>
      {ConfirmDialog}
    </>
  );
}
