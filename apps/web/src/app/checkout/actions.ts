"use server";

import crypto from "node:crypto";
import { prisma } from "@/lib/db";
import type { CartLine } from "@/store/cart";

const DELIVERY_OPTIONS: Record<string, number> = {
  "Warri delivery": 2000,
  "Nationwide delivery": 6000,
};

export type CheckoutInput = {
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  delivery: string;
  lines: CartLine[];
};

export async function createOrder(input: CheckoutInput) {
  if (input.lines.length === 0) throw new Error("Your bag is empty.");

  const deliveryCost = DELIVERY_OPTIONS[input.delivery] ?? 2000;
  const subtotal = input.lines.reduce(
    (sum, line) => sum + line.price * line.qty,
    0,
  );
  const total = subtotal + deliveryCost;
  const orderNumber = "JD-" + Math.floor(100000 + Math.random() * 900000);
  const cancellationToken = crypto.randomBytes(24).toString("hex");

  const order = await prisma.order.create({
    data: {
      orderNumber,
      cancellationToken,
      customerName: `${input.firstName} ${input.lastName}`,
      email: input.email,
      phone: input.phone,
      address: input.address,
      city: input.city,
      state: input.state,
      deliveryMethod: input.delivery,
      deliveryCost,
      subtotal,
      total,
      items: {
        create: input.lines.map((line) => ({
          name: line.name,
          price: line.price,
          imageUrl: line.image,
          qty: line.qty,
          productId: line.id,
        })),
      },
    },
  });

  return {
    orderNumber: order.orderNumber,
    cancellationToken,
  };
}

export async function cancelOrder(orderNumber: string, token: string) {
  const order = await prisma.order.findUnique({
    where: { orderNumber },
    select: { id: true, status: true, cancellationToken: true },
  });

  if (!order || order.cancellationToken !== token) {
    throw new Error("Invalid order cancellation link.");
  }

  if (order.status !== "PENDING") {
    throw new Error("Only pending orders can be cancelled.");
  }

  await prisma.order.update({
    where: { id: order.id },
    data: { status: "CANCELLED" },
  });
}
