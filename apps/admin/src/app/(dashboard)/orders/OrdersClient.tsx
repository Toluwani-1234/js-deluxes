"use client";

import Link from "next/link";
import { formatNaira } from "@/lib/format";
import { OrderStatusSelect } from "./OrderStatusSelect";
import { OrderRestoreButton } from "./OrderRestoreButton";
import type { OrderStatus } from "@js-deluxe/database";

type Order = {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  city: string;
  total: number;
  status: OrderStatus;
  createdAt: Date;
};

export function OrdersClient({
  orders,
  archived = false,
}: {
  orders: Order[];
  archived?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      {orders.length === 0 ? (
        <p className="p-8 text-center text-sm text-[#a9788c]">{archived ? "No archived orders." : "No orders yet."}</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-[#a9788c]">
              <th className="px-5 py-3 font-semibold">Order</th>
              <th className="px-5 py-3 font-semibold">Customer</th>
              <th className="px-5 py-3 font-semibold">City</th>
              <th className="px-5 py-3 font-semibold">Total</th>
              <th className="px-5 py-3 font-semibold">Placed</th>
              <th className="px-5 py-3 font-semibold">Status</th>
              {archived && <th className="px-5 py-3 font-semibold" />}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-line last:border-0">
                <td className="px-5 py-3 font-semibold">
                  <Link href={`/orders/${order.id}`} className="text-clay hover:underline">
                    {order.orderNumber}
                  </Link>
                </td>
                <td className="px-5 py-3">
                  {order.customerName}
                  <div className="text-xs text-[#a9788c]">{order.phone}</div>
                </td>
                <td className="px-5 py-3 text-[#6d4557]">{order.city}</td>
                <td className="px-5 py-3 font-semibold">{formatNaira(order.total)}</td>
                <td className="px-5 py-3 text-[#a9788c]">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="px-5 py-3">
                  <OrderStatusSelect orderId={order.id} status={order.status} />
                </td>
                {archived && (
                  <td className="px-5 py-3 text-right">
                    <OrderRestoreButton orderId={order.id} />
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
