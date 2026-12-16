"use client";

import { useCart } from "@/store/cart";

type Props = {
  id: string;
  name: string;
  price: number;
  image: string;
  className?: string;
  label?: string;
};

export function AddToCartButton({ id, name, price, image, className, label = "Quick add" }: Props) {
  const addItem = useCart((state) => state.addItem);

  return (
    <button
      type="button"
      className={className ?? "quick-add"}
      onClick={(event) => {
        event.preventDefault();
        addItem({ id, name, price, image });
      }}
    >
      {label}
    </button>
  );
}
