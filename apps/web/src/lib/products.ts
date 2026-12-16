import { prisma } from "./db";
import { getActiveFlashSale } from "./flash-sale";
import type { ProductCardData } from "@/components/ProductCard";

function toCardData(
  product: {
    id: string;
    slug: string;
    name: string;
    brand: string | null;
    price: number;
    salePrice: number | null;
    flashSaleId: string | null;
    images: { url: string }[];
  },
  activeFlashSaleId: string | null,
  isNew = false,
): ProductCardData {
  const isOnSale = Boolean(activeFlashSaleId) && product.flashSaleId === activeFlashSaleId && product.salePrice != null;
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    brand: product.brand,
    imageUrl: product.images[0]?.url ?? "/placeholder.png",
    price: isOnSale ? (product.salePrice as number) : product.price,
    originalPrice: isOnSale ? product.price : null,
    isOnSale,
    isNew,
  };
}

export async function getFeaturedProducts(limit = 4): Promise<ProductCardData[]> {
  const [activeFlashSale, products] = await Promise.all([
    getActiveFlashSale(),
    prisma.product.findMany({
      where: { isPublished: true, isFeatured: true },
      include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
      orderBy: { createdAt: "desc" },
      take: limit,
    }),
  ]);
  return products.map((p) => toCardData(p, activeFlashSale?.id ?? null));
}

export async function getProductsByCategory(categorySlug: string): Promise<ProductCardData[]> {
  const [activeFlashSale, products] = await Promise.all([
    getActiveFlashSale(),
    prisma.product.findMany({
      where: { isPublished: true, category: { slug: categorySlug } },
      include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
      orderBy: { createdAt: "desc" },
    }),
  ]);
  return products.map((p) => toCardData(p, activeFlashSale?.id ?? null));
}

export async function getNewArrivals(limit = 12): Promise<ProductCardData[]> {
  const [activeFlashSale, products] = await Promise.all([
    getActiveFlashSale(),
    prisma.product.findMany({
      where: { isPublished: true },
      include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
      orderBy: { createdAt: "desc" },
      take: limit,
    }),
  ]);
  return products.map((p) => toCardData(p, activeFlashSale?.id ?? null, true));
}

export async function getFlashSaleProducts(): Promise<{ saleName: string | null; products: ProductCardData[] }> {
  const activeFlashSale = await getActiveFlashSale();
  if (!activeFlashSale) return { saleName: null, products: [] };

  const products = await prisma.product.findMany({
    where: { isPublished: true, flashSaleId: activeFlashSale.id },
    include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
  });

  return { saleName: activeFlashSale.name, products: products.map((p) => toCardData(p, activeFlashSale.id)) };
}

export async function getProductBySlug(slug: string) {
  const [activeFlashSale, product] = await Promise.all([
    getActiveFlashSale(),
    prisma.product.findUnique({
      where: { slug },
      include: { images: { orderBy: { sortOrder: "asc" } }, category: true },
    }),
  ]);
  if (!product) return null;

  const card = toCardData(product, activeFlashSale?.id ?? null);
  return { ...product, card };
}
