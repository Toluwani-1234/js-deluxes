import Link from "next/link";
import { prisma } from "@/lib/db";
import { OrdersClient } from "./OrdersClient";

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: { archived?: string };
}) {
  const showArchived = searchParams.archived === "1";

  const orders = await prisma.order.findMany({
    where: { archivedAt: showArchived ? { not: null } : null },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-clay">
            Order management
          </p>
          <h1 className="text-2xl font-bold italic">
            {showArchived ? "Archived orders" : "Orders"}
          </h1>
          <p className="mt-1 text-sm text-[#8a6473]">
            {showArchived
              ? "Old orders kept for record-keeping."
              : "Orders that still need attention."}
          </p>
        </div>
        <Link
          href={showArchived ? "/orders" : "/orders?archived=1"}
          className="rounded-full border border-line bg-white px-4 py-2.5 text-xs font-semibold">
          {showArchived ? "View active orders" : "View archived orders"}
        </Link>
      </div>

      <OrdersClient orders={orders} archived={showArchived} />
    </div>
  );
}
