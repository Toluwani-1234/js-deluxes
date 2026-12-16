"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createFlashSale,
  activateFlashSale,
  deactivateFlashSale,
  deleteFlashSale,
} from "@/actions/flash-sale";
import { useConfirm } from "@/components/ConfirmDialog";

type FlashSale = {
  id: string;
  name: string;
  isActive: boolean;
  endsAt: Date | null;
  _count: { products: number };
};

export function FlashSaleClient({ sales }: { sales: FlashSale[] }) {
  const router = useRouter();
  const { confirm, ConfirmDialog } = useConfirm();

  const [name, setName] = useState("");
  const [endsAt, setEndsAt] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) return;

    setSaving(true);

    try {
      await createFlashSale({
        name,
        endsAt: endsAt ? new Date(endsAt).toISOString() : null,
      });

      setName("");
      setEndsAt("");

      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(sale: FlashSale) {
    const confirmed = await confirm({
      title: `Delete "${sale.name}"?`,
      description:
        "Products attached to this sale will be removed from the sale and their sale prices cleared. This action cannot be undone.",
      confirmLabel: "Delete",
    });

    if (!confirmed) return;

    try {
      await deleteFlashSale(sale.id);
      router.refresh();
    } catch (err) {
      console.error("Failed to delete flash sale:", err);
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-8">
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          {sales.length === 0 ? (
            <p className="p-8 text-center text-sm text-[#a9788c]">
              No flash sales created yet.
            </p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-[#a9788c]">
                  <th className="px-5 py-3 font-semibold">Sale</th>
                  <th className="px-5 py-3 font-semibold">Products</th>
                  <th className="px-5 py-3 font-semibold">Ends</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>

              <tbody>
                {sales.map((sale) => (
                  <tr
                    key={sale.id}
                    className="border-b border-line last:border-0">
                    <td className="px-5 py-3 font-medium">
                      {sale.name}

                      {sale.isActive && (
                        <span className="ml-2 rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
                          Live on site
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-3 text-[#6d4557]">
                      {sale._count.products}
                    </td>

                    <td className="px-5 py-3 text-[#6d4557]">
                      {sale.endsAt
                        ? new Date(sale.endsAt).toLocaleString()
                        : "No end date"}
                    </td>

                    <td className="px-5 py-3 text-right">
                      <div className="flex flex-wrap items-center justify-end gap-3">
                        {sale.isActive ? (
                          <button
                            type="button"
                            onClick={async () => {
                              await deactivateFlashSale(sale.id);
                              router.refresh();
                            }}
                            className="text-xs font-semibold text-red-600">
                            End sale
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={async () => {
                              await activateFlashSale(sale.id);
                              router.refresh();
                            }}
                            className="text-xs font-semibold text-clay">
                            Go live
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleDelete(sale)}
                          className="text-xs font-semibold text-red-700">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <form
          onSubmit={handleCreate}
          className="h-fit rounded-2xl border border-line bg-white p-5">
          <h2 className="mb-1 font-semibold">Create a sale</h2>

          <p className="mb-4 text-xs text-[#a9788c]">
            Creating a sale doesn&apos;t make it live. Attach sale prices to
            products (from each product&apos;s edit page), then hit &quot;Go
            live&quot; here when you&apos;re ready.
          </p>

          <label className="field mb-4 block">
            Sale name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="e.g. Independence Day Sale"
              className="input"
            />
          </label>

          <label className="field mb-4 block">
            Auto-end at (optional)
            <input
              type="datetime-local"
              value={endsAt}
              onChange={(e) => setEndsAt(e.target.value)}
              className="input"
            />
          </label>

          <button
            type="submit"
            disabled={saving}
            className="btn-primary w-full">
            {saving ? "Creating…" : "Create sale"}
          </button>
        </form>
      </div>

      {ConfirmDialog}
    </>
  );
}
