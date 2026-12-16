"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/store/cart";
import { formatNaira } from "@/lib/format";

export function CartDrawer() {
  const { lines, isOpen, close, changeQty, removeItem, subtotal } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-deep/45 transition-opacity ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        onClick={close}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-[420px] flex-col bg-paper p-7 shadow-2xl transition-transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-serif text-2xl italic">Your cart</h2>
          <button aria-label="Close cart" onClick={close} className="text-2xl leading-none">
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {lines.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#a9788c]">
              Your cart is waiting for something beautiful.
            </p>
          ) : (
            <div className="flex flex-col gap-5">
              {lines.map((line) => (
                <div key={line.id} className="grid grid-cols-[70px_1fr_24px] items-start gap-3.5">
                  <div className="relative h-[70px] w-[70px] overflow-hidden rounded-lg">
                    <Image src={line.image} alt="" fill className="object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{line.name}</p>
                    <p className="mt-1 text-[13px] text-[#a9788c]">{formatNaira(line.price)}</p>
                    <div className="mt-2 flex items-center gap-2.5">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() => changeQty(line.id, -1)}
                        className="h-6 w-6 rounded-full border border-line bg-white text-sm"
                      >
                        −
                      </button>
                      <span>{line.qty}</span>
                      <button
                        aria-label="Increase quantity"
                        onClick={() => changeQty(line.id, 1)}
                        className="h-6 w-6 rounded-full border border-line bg-white text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    aria-label="Remove item"
                    onClick={() => removeItem(line.id)}
                    className="text-lg text-[#c19aab]"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {lines.length > 0 && (
          <div className="mt-4 border-t border-line pt-5">
            <div className="mb-1 flex justify-between text-[15px] font-semibold">
              <span>Subtotal</span>
              <strong>{formatNaira(subtotal())}</strong>
            </div>
            <p className="mb-4 text-xs text-[#a9819a]">Delivery is calculated at checkout.</p>
            <Link href="/checkout" onClick={close} className="btn-dark block w-full text-center">
              Checkout securely →
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
