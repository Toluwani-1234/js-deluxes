import { prisma } from "@/lib/db";
import { CategoriesClient } from "./CategoriesClient";

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold italic">Categories</h1>
      <CategoriesClient categories={categories} />
    </div>
  );
}
