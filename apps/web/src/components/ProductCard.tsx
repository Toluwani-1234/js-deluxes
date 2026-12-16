import Image from "next/image";
import Link from "next/link";
import { formatNaira } from "@/lib/format";
import { AddToCartButton } from "./AddToCartButton";

export type ProductCardData = {
  id: string;
  slug: string;
  name: string;
  brand: string | null;
  imageUrl: string;
  price: number;
  originalPrice: number | null;
  isOnSale: boolean;
  isNew?: boolean;
};

export function ProductCard({ product }: { product: ProductCardData }) {
  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
        {(product.isOnSale || product.isNew) && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-clay px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
            {product.isOnSale ? "Sale" : "New"}
          </span>
        )}

        <Link
          href={`/products/${product.slug}`}
          className="block h-full w-full">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 800px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <AddToCartButton
          id={product.id}
          name={product.name}
          price={product.price}
          image={product.imageUrl}
          className="quick-add absolute inset-x-3 bottom-3 z-10 w-auto rounded-full bg-white px-4 py-3 text-center text-[11px] font-semibold uppercase tracking-wider text-deep opacity-0 shadow-sm transition group-hover:opacity-100"
        />
      </div>

      {product.brand && (
        <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-[#a9788c] sm:mt-4">
          {product.brand}
        </p>
      )}

      <h3 className="mt-1 truncate text-[14px] font-medium sm:text-[15px]">
        <Link href={`/products/${product.slug}`}>{product.name}</Link>
      </h3>

      <p className="mt-2 font-semibold text-clay">
        {product.isOnSale && product.originalPrice && (
          <s className="mr-1.5 font-normal text-[#b79aa6]">
            {formatNaira(product.originalPrice)}
          </s>
        )}
        {formatNaira(product.price)}
      </p>
    </article>
  );
}
