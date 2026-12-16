"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { deleteProduct, togglePublished } from "@/actions/products";
import { useConfirm } from "@/components/ConfirmDialog";

export function ProductRowActions({
  productId,
  isPublished,
}: {
  productId: string;
  isPublished: boolean;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const { confirm, ConfirmDialog } = useConfirm();

  async function handleDelete() {
    const ok = await confirm({
      title: "Delete this product?",
      description: "This action cannot be undone.",
      confirmLabel: "Delete",
    });

    if (!ok) return;

    startTransition(async () => {
      await deleteProduct(productId);
      router.refresh();
    });
  }

  function handleTogglePublished() {
    startTransition(async () => {
      await togglePublished(productId, !isPublished);
      router.refresh();
    });
  }

  return (
    <>
      <div className="flex justify-end gap-3 text-xs font-semibold">
        <Link href={`/products/${productId}/edit`} className="text-clay">
          Edit
        </Link>

        <button
          type="button"
          disabled={isPending}
          onClick={handleTogglePublished}
          className="text-[#6d4557] disabled:opacity-50">
          {isPublished ? "Hide" : "Publish"}
        </button>

        <button
          type="button"
          disabled={isPending}
          onClick={handleDelete}
          className="text-red-600 disabled:opacity-50">
          {isPending ? "Deleting…" : "Delete"}
        </button>
      </div>

      {ConfirmDialog}
    </>
  );
}
