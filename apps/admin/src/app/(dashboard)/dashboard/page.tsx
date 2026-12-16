import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatNaira } from "@/lib/format";
import { getGreeting } from "@/lib/greeting";

export default async function DashboardPage() {
  const [
    productCount,
    publishedCount,
    pendingOrders,
    activeOrders,
    revenueOrders,
    lowStockProducts,
    recentOrders,
    activeFlashSale,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { isPublished: true } }),
    prisma.order.count({ where: { status: "PENDING", archivedAt: null } }),
    prisma.order.count({
      where: { archivedAt: null, status: { not: "CANCELLED" } },
    }),
    prisma.order.findMany({
      where: { archivedAt: null, status: { not: "CANCELLED" } },
      select: { total: true },
    }),
    prisma.product.findMany({
      where: { isPublished: true, stock: { lte: 5 } },
      orderBy: { stock: "asc" },
      take: 5,
      select: { id: true, name: true, stock: true },
    }),
    prisma.order.findMany({
      where: { archivedAt: null },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
    prisma.flashSale.findFirst({
      where: { isActive: true },
      orderBy: { updatedAt: "desc" },
    }),
  ]);

  const revenue = revenueOrders.reduce((sum, order) => sum + order.total, 0);

  const stats = [
    { label: "Total products", value: productCount, href: "/products" },
    { label: "Live products", value: publishedCount, href: "/products" },
    { label: "Active orders", value: activeOrders, href: "/orders" },
    { label: "Pending confirmation", value: pendingOrders, href: "/orders" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-clay">
            J&apos;s Deluxe back office
          </p>
          <h1 className="text-3xl font-bold italic">{getGreeting()}</h1>
          <p className="mt-2 text-sm text-[#8a6473]">
            A quick view of what is happening across the store.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/products/new" className="btn-primary">
            + Add product
          </Link>
          <Link
            href="/flash-sale"
            className="rounded-full border border-line bg-white px-5 py-3 text-xs font-semibold">
            Manage sale
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-sm">
            <p className="text-3xl font-bold">{stat.value}</p>
            <p className="mt-1 text-xs text-[#a9788c]">{stat.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_.6fr]">
        <section className="rounded-2xl border border-line bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Store performance</h2>
              <p className="mt-1 text-xs text-[#a9788c]">
                Non-cancelled active-order value
              </p>
            </div>
            <p className="font-serif text-2xl font-bold italic text-clay">
              {formatNaira(revenue)}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-sand p-4">
              <p className="text-xs text-[#8a6473]">Products</p>
              <p className="mt-1 font-semibold">{productCount}</p>
            </div>
            <div className="rounded-xl bg-sand p-4">
              <p className="text-xs text-[#8a6473]">Live</p>
              <p className="mt-1 font-semibold">{publishedCount}</p>
            </div>
            <div className="rounded-xl bg-sand p-4">
              <p className="text-xs text-[#8a6473]">Active orders</p>
              <p className="mt-1 font-semibold">{activeOrders}</p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-white p-5">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-clay">
            Flash sale
          </p>
          <h2 className="font-serif text-xl font-bold italic">
            {activeFlashSale?.name ?? "No sale running"}
          </h2>
          <p className="mt-2 text-sm text-[#8a6473]">
            {activeFlashSale
              ? "Your storefront is currently promoting this sale."
              : "Create and schedule your next campaign."}
          </p>
          <Link
            href="/flash-sale"
            className="mt-4 inline-block text-xs font-semibold text-clay">
            Open flash sale →
          </Link>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_.6fr]">
        <section className="overflow-hidden rounded-2xl border border-line bg-white">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <div>
              <h2 className="font-semibold">Recent orders</h2>
              <p className="mt-1 text-xs text-[#a9788c]">Latest activity</p>
            </div>
            <Link href="/orders" className="text-xs font-semibold text-clay">
              View all →
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="p-8 text-sm text-[#a9788c]">No orders yet.</p>
          ) : (
            <div className="divide-y divide-line">
              {recentOrders.map((order) => (
                <Link
                  key={order.id}
                  href={`/orders/${order.id}`}
                  className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-sand/40">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      {order.orderNumber}
                    </p>
                    <p className="mt-1 text-xs text-[#a9788c]">
                      {order.customerName}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">
                      {formatNaira(order.total)}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-wider text-[#a9788c]">
                      {order.status}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-line bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Low stock</h2>
              <p className="mt-1 text-xs text-[#a9788c]">5 units or fewer</p>
            </div>
            <Link href="/products" className="text-xs font-semibold text-clay">
              Manage →
            </Link>
          </div>
          {lowStockProducts.length === 0 ? (
            <p className="text-sm text-[#a9788c]">
              Everything is comfortably stocked.
            </p>
          ) : (
            <div className="space-y-3">
              {lowStockProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}/edit`}
                  className="flex items-center justify-between gap-3 rounded-xl bg-sand px-3 py-3">
                  <span className="truncate text-sm">{product.name}</span>
                  <span className="shrink-0 rounded-full bg-white px-2 py-1 text-[10px] font-bold text-clay">
                    {product.stock} left
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
