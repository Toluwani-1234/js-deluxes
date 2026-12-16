import { prisma } from "@/lib/db";
import { ProductForm } from "@/components/ProductForm";

export default async function NewProductPage() {
  const [categories, flashSales] = await Promise.all([
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.flashSale.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold italic">Add product</h1>
      <ProductForm categories={categories} flashSales={flashSales} />
    </div>
  );
}
