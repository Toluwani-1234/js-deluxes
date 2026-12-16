import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/db";
import { formatNaira } from "@/lib/format";
import { ProductRowActions } from "./ProductRowActions";

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    include: {
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
      category: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold italic">Products</h1>
          <p className="text-sm text-[#8a6473]">{products.length} total</p>
        </div>
        <Link href="/products/new" className="btn-primary">
          + Add product
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line p-16 text-center text-sm text-[#a9788c]">
          No products yet. Add your first one to see it live on the storefront.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="min-w-[760px] w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs uppercase tracking-wider text-[#a9788c]">
                <th className="px-5 py-3 font-semibold">Product</th>
                <th className="px-5 py-3 font-semibold">Category</th>
                <th className="px-5 py-3 font-semibold">Price</th>
                <th className="px-5 py-3 font-semibold">Stock</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-line last:border-0">
                  <td className="flex items-center gap-3 px-5 py-3">
                    <div className="relative h-11 w-11 overflow-hidden rounded-lg bg-sand">
                      {product.images[0] && (
                        <Image
                          src={product.images[0].url}
                          alt=""
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <span className="font-medium">{product.name}</span>
                  </td>
                  <td className="px-5 py-3 text-[#6d4557]">
                    {product.category.name}
                  </td>
                  <td className="px-5 py-3">
                    {formatNaira(product.salePrice ?? product.price)}
                  </td>
                  <td className="px-5 py-3">{product.stock}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        product.isPublished
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}>
                      {product.isPublished ? "Live" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <ProductRowActions
                      productId={product.id}
                      isPublished={product.isPublished}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
