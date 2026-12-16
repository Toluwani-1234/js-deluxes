"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = {
  id: string; // product id
  name: string;
  price: number; // effective price at time of adding (Naira)
  image: string;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  isOpen: boolean;
  addItem: (item: Omit<CartLine, "qty">) => void;
  removeItem: (id: string) => void;
  changeQty: (id: string, delta: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  subtotal: () => number;
  count: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      addItem: (item) =>
        set((state) => {
          const existing = state.lines.find((line) => line.id === item.id);
          if (existing) {
            return {
              lines: state.lines.map((line) =>
                line.id === item.id ? { ...line, qty: line.qty + 1 } : line,
              ),
              isOpen: true,
            };
          }
          return { lines: [...state.lines, { ...item, qty: 1 }], isOpen: true };
        }),
      removeItem: (id) =>
        set((state) => ({ lines: state.lines.filter((line) => line.id !== id) })),
      changeQty: (id, delta) =>
        set((state) => ({
          lines: state.lines
            .map((line) => (line.id === id ? { ...line, qty: line.qty + delta } : line))
            .filter((line) => line.qty > 0),
        })),
      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      subtotal: () => get().lines.reduce((sum, line) => sum + line.price * line.qty, 0),
      count: () => get().lines.reduce((sum, line) => sum + line.qty, 0),
    }),
    { name: "js-deluxe-cart" },
  ),
);
