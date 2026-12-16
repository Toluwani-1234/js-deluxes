import { ProductCard } from "@/components/ProductCard";
import { prisma } from "@/lib/db";

export default async function ShopPage() {
  const products = await prisma.product.findMany({
    where: { isPublished: true },
    include: {
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
      category: true,
      flashSale: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="mx-auto w-[calc(100%-32px)] max-w-[1180px] py-12 sm:w-[calc(100%-48px)] sm:py-16">
      <div className="mb-8 sm:mb-10">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-clay">
          The collection
        </p>
        <h1 className="font-serif text-4xl font-bold italic sm:text-5xl">
          Shop all
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#8a6473]">
          Explore the full J&apos;s Deluxe collection — fashion, beauty,
          accessories and lifestyle pieces.
        </p>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line p-12 text-center text-sm text-[#a9788c]">
          The collection is being updated. Check back soon.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {products.map((product) => (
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
                isNew: product.createdAt.getTime() > Date.now() - 30 * 86400000,
              }}
            />
          ))}
        </div>
      )}
    </main>
  );
}
