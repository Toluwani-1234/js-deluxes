import { ProductCard } from "@/components/ProductCard";
import { getFlashSaleProducts } from "@/lib/products";
import { getActiveFlashSale } from "@/lib/flash-sale";
import { FlashSaleCountdown } from "@/components/FlashSaleCountdown";

export default async function FlashSalePage() {
  const [{ saleName, products }, activeSale] = await Promise.all([
    getFlashSaleProducts(),
    getActiveFlashSale(),
  ]);

  if (!saleName) {
    return (
      <main className="mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-48px)] py-24 text-center">
        <h1 className="mb-3 font-serif text-4xl font-bold italic">
          No sale running right now
        </h1>
        <p className="text-[#8a6473]">
          Check back soon, or follow us on TikTok so you never miss a drop.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-48px)] py-16">
      <h1 className="mb-2 font-serif text-4xl font-bold italic">{saleName}</h1>
      <p className="mb-6 text-[#8a6473]">
        Limited treasures, very special prices.
      </p>
      {activeSale?.endsAt && (
        <div className="mb-10 inline-flex rounded-2xl bg-deep px-4 py-4 text-white">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-white/60">
              Ends in
            </p>
            <FlashSaleCountdown
              endsAt={activeSale.endsAt.toISOString()}
              compact
            />
          </div>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
