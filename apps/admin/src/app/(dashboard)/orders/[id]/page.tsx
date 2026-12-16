import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatNaira } from "@/lib/format";
import { OrderStatusSelect } from "../OrderStatusSelect";
import { OrderArchiveButton } from "../OrderArchiveButton";

export default async function OrderDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const order = await prisma.order.findUnique({
    where: { id: params.id },
    include: { items: true },
  });

  if (!order) notFound();

  return (
    <div className="max-w-3xl">
      <Link href="/orders" className="mb-6 inline-block text-sm text-[#a9788c]">
        ← Back to orders
      </Link>

      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold italic">{order.orderNumber}</h1>
          <p className="mt-1 text-xs text-[#a9788c]">
            Placed {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <OrderStatusSelect orderId={order.id} status={order.status} />
          <OrderArchiveButton orderId={order.id} />
        </div>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-clay">
            Customer
          </h2>
          <dl className="space-y-1.5 text-sm">
            <div>
              <dt className="inline text-[#a9788c]">Name: </dt>
              <dd className="inline font-medium">{order.customerName}</dd>
            </div>
            <div>
              <dt className="inline text-[#a9788c]">Email: </dt>
              <dd className="inline font-medium">{order.email}</dd>
            </div>
            <div>
              <dt className="inline text-[#a9788c]">Phone: </dt>
              <dd className="inline font-medium">{order.phone}</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-clay">
            Delivery
          </h2>
          <dl className="space-y-1.5 text-sm">
            <div>
              <dt className="inline text-[#a9788c]">Address: </dt>
              <dd className="inline font-medium">{order.address}</dd>
            </div>
            <div>
              <dt className="inline text-[#a9788c]">City: </dt>
              <dd className="inline font-medium">{order.city}</dd>
            </div>
            <div>
              <dt className="inline text-[#a9788c]">State: </dt>
              <dd className="inline font-medium">{order.state}</dd>
            </div>
            <div>
              <dt className="inline text-[#a9788c]">Method: </dt>
              <dd className="inline font-medium">{order.deliveryMethod}</dd>
            </div>
          </dl>
        </section>
      </div>

      <section className="overflow-hidden rounded-2xl border border-line bg-white">
        <h2 className="border-b border-line px-5 py-3 text-xs font-bold uppercase tracking-widest text-clay">
          Items
        </h2>
        <table className="w-full text-sm">
          <tbody>
            {order.items.map((item) => (
              <tr key={item.id} className="border-b border-line last:border-0">
                <td className="px-5 py-3 font-medium">{item.name}</td>
                <td className="px-5 py-3 text-[#a9788c]">Qty {item.qty}</td>
                <td className="px-5 py-3 text-right font-semibold">
                  {formatNaira(item.price * item.qty)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="space-y-1.5 border-t border-line px-5 py-4">
          <div className="flex justify-between text-sm text-[#6d4557]">
            <span>Subtotal</span>
            <span>{formatNaira(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-[#6d4557]">
            <span>Delivery</span>
            <span>{formatNaira(order.deliveryCost)}</span>
          </div>
          <div className="flex justify-between font-bold italic text-clay">
            <span>Total</span>
            <span>{formatNaira(order.total)}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
