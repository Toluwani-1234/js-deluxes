import { ProductCard } from "@/components/ProductCard";
import { getNewArrivals } from "@/lib/products";

export default async function NewArrivalsPage() {
  const products = await getNewArrivals();

  return (
    <main className="mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-48px)] py-16">
      <h1 className="mb-2 font-serif text-4xl font-bold italic">
        New arrivals
      </h1>
      <p className="mb-10 text-[#8a6473]">
        The latest pieces, selected to bring a little more beauty to your
        everyday.
      </p>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
