"use client";

import { useCallback, useRef, useState } from "react";

type ConfirmOptions = {
  title?: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
};

export function useConfirm() {
  const [options, setOptions] = useState<ConfirmOptions | null>(null);
  const resolver = useRef<(value: boolean) => void>();

  const confirm = useCallback((opts: ConfirmOptions | string) => {
    const normalized = typeof opts === "string" ? { description: opts } : opts;
    setOptions(normalized);
    return new Promise<boolean>((resolve) => {
      resolver.current = resolve;
    });
  }, []);

  function handle(result: boolean) {
    setOptions(null);
    resolver.current?.(result);
  }

  const ConfirmDialog = options ? (
    <div
      role="alertdialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/40 px-4 backdrop-blur-sm"
      onClick={() => handle(false)}>
      <div
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}>
        {options.title && (
          <h2 className="text-base font-bold text-ink">{options.title}</h2>
        )}
        <p className="mt-2 text-sm leading-6 text-[#6d4557]">
          {options.description}
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => handle(false)}
            className="rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink hover:bg-sand">
            {options.cancelLabel ?? "Cancel"}
          </button>
          <button
            type="button"
            onClick={() => handle(true)}
            className={`rounded-full px-4 py-2 text-xs font-semibold text-white ${
              options.danger
                ? "bg-red-600 hover:bg-red-700"
                : "bg-clay hover:opacity-90"
            }`}>
            {options.confirmLabel ?? "Confirm"}
          </button>
        </div>
      </div>
    </div>
  ) : null;

  return { confirm, ConfirmDialog };
}
