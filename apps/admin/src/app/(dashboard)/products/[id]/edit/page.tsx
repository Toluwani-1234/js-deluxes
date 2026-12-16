import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ProductForm } from "@/components/ProductForm";

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const [product, categories, flashSales] = await Promise.all([
    prisma.product.findUnique({
      where: { id: params.id },
      include: { images: { orderBy: { sortOrder: "asc" } } },
    }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.flashSale.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  if (!product) notFound();

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold italic">Edit product</h1>
      <ProductForm
        categories={categories}
        flashSales={flashSales}
        initial={{
          id: product.id,
          name: product.name,
          brand: product.brand,
          description: product.description,
          price: product.price,
          salePrice: product.salePrice,
          stock: product.stock,
          categoryId: product.categoryId,
          isPublished: product.isPublished,
          isFeatured: product.isFeatured,
          flashSaleId: product.flashSaleId,
          images: product.images.map((image) => ({ url: image.url })),
        }}
      />
    </div>
  );
}
