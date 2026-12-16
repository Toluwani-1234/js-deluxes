import { ProductCard } from "@/components/ProductCard";
import { prisma } from "@/lib/db";

export default async function BestSellersPage() {
  const orderItems = await prisma.orderItem.findMany({
    where: {
      productId: { not: null },
      order: { status: { not: "CANCELLED" } },
    },
    select: { productId: true, qty: true },
  });

  const totals = new Map<string, number>();
  for (const item of orderItems) {
    if (!item.productId) continue;
    totals.set(item.productId, (totals.get(item.productId) ?? 0) + item.qty);
  }

  const ids = [...totals.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([id]) => id);
  const products = ids.length
    ? await prisma.product.findMany({
        where: { id: { in: ids }, isPublished: true },
        include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
      })
    : [];

  const byId = new Map(products.map((product) => [product.id, product]));

  return (
    <main className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-12 sm:w-[calc(100%-48px)] sm:py-16">
      <div className="mb-8 sm:mb-10">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-clay">
          Loved by customers
        </p>
        <h1 className="font-serif text-4xl font-bold italic sm:text-5xl">
          Best sellers
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8a6473]">
          The pieces customers keep coming back for.
        </p>
      </div>

      {ids.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line p-12 text-center text-sm text-[#a9788c]">
          Best sellers will appear here as orders come in.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {ids.map((id) => {
            const product = byId.get(id);
            if (!product) return null;
            return (
              <ProductCard
                key={product.id}
                product={{
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  brand: product.brand,
                  imageUrl: product.images[0]?.url ?? "/placeholder.png",
                  price: product.salePrice ?? product.price,
                  originalPrice: product.salePrice ? product.price : null,
                  isOnSale: Boolean(product.salePrice),
                }}
              />
            );
          })}
        </div>
      )}
    </main>
  );
}
