import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/db";
import { formatNaira } from "@/lib/format";

export default async function NewArrivalsAdminPage() {
  const products = await prisma.product.findMany({
    where: {
      isPublished: true,
    },
    include: {
      images: {
        orderBy: {
          sortOrder: "asc",
        },
        take: 1,
      },
      category: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 12,
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold italic">New arrivals</h1>

        <p className="mt-1 max-w-xl text-sm text-[#8a6473]">
          These are the 12 most recently added published products. New arrivals
          are automatic — there is no separate toggle to maintain.
        </p>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line p-12 text-center text-sm text-[#a9788c]">
          No published products yet.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}/edit`}
              className="group overflow-hidden rounded-2xl border border-line bg-white">
              <div className="relative aspect-square bg-sand">
                {product.images[0] && (
                  <Image
                    src={product.images[0].url}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                )}

                <span className="absolute left-3 top-3 rounded-full bg-clay px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white">
                  New
                </span>
              </div>

              <div className="p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#a9788c]">
                  {product.category.name}
                </p>

                <h2 className="mt-1 font-medium">{product.name}</h2>

                <p className="mt-2 text-sm font-semibold text-clay">
                  {formatNaira(product.salePrice ?? product.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
