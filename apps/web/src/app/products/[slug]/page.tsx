import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/products";
import { formatNaira } from "@/lib/format";
import { AddToCartButton } from "@/components/AddToCartButton";

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const mainImage = product.images[0]?.url ?? "/placeholder.png";

  return (
    <main className="mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-48px)] py-16">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <div className="relative h-[480px] overflow-hidden rounded-2xl bg-sand">
            <Image
              src={mainImage}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {product.images.slice(1).map((image) => (
                <div
                  key={image.id}
                  className="relative h-24 overflow-hidden rounded-lg bg-sand">
                  <Image src={image.url} alt="" fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          {product.brand && (
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#a9788c]">
              {product.brand}
            </p>
          )}
          <h1 className="mb-3 font-serif text-4xl font-bold italic">
            {product.name}
          </h1>
          <p className="mb-6 text-2xl font-semibold text-clay">
            {product.card.isOnSale && product.card.originalPrice && (
              <s className="mr-2 font-normal text-[#b79aa6]">
                {formatNaira(product.card.originalPrice)}
              </s>
            )}
            {formatNaira(product.card.price)}
          </p>
          <p className="mb-8 leading-relaxed text-[#6d4557]">
            {product.description}
          </p>

          {product.stock > 0 ? (
            <AddToCartButton
              id={product.id}
              name={product.name}
              price={product.card.price}
              image={mainImage}
              className="btn-dark"
              label="Add to bag →"
            />
          ) : (
            <p className="rounded-full border border-line px-6 py-3.5 text-center text-sm text-[#a9788c]">
              Currently out of stock
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
