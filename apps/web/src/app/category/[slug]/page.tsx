import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { getProductsByCategory } from "@/lib/products";
import { prisma } from "@/lib/db";

export default async function CategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const category = await prisma.category.findUnique({
    where: { slug: params.slug },
  });
  if (!category) notFound();

  const products = await getProductsByCategory(params.slug);

  return (
    <main className="mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-48px)] py-16">
      <h1 className="mb-2 font-serif text-4xl font-bold italic">
        {category.name}
      </h1>
      <p className="mb-10 text-[#8a6473]">
        {products.length} piece{products.length === 1 ? "" : "s"}
      </p>

      {products.length === 0 ? (
        <p className="text-[#a9788c]">Nothing here yet — check back soon.</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
