"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { authOptions } from "@/lib/auth";

async function requireSession() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
  return session;
}

function slugify(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export type ProductFormInput = {
  name: string;
  brand: string;
  description: string;
  price: number;
  salePrice: number | null;
  stock: number;
  categoryId: string;
  isPublished: boolean;
  isFeatured: boolean;
  flashSaleId: string | null;
  images: { url: string }[];
};

export async function createProduct(input: ProductFormInput) {
  await requireSession();

  const baseSlug = slugify(input.name);
  let slug = baseSlug;
  let attempt = 1;
  while (await prisma.product.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${++attempt}`;
  }

  const product = await prisma.product.create({
    data: {
      name: input.name,
      slug,
      brand: input.brand || null,
      description: input.description,
      price: input.price,
      salePrice: input.salePrice,
      stock: input.stock,
      categoryId: input.categoryId,
      isPublished: input.isPublished,
      isFeatured: input.isFeatured,
      flashSaleId: input.flashSaleId,
      images: {
        create: input.images.map((image, index) => ({ url: image.url, sortOrder: index })),
      },
    },
  });

  revalidatePath("/products");
  return product.id;
}

export async function updateProduct(id: string, input: ProductFormInput) {
  await requireSession();

  await prisma.$transaction([
    prisma.productImage.deleteMany({ where: { productId: id } }),
    prisma.product.update({
      where: { id },
      data: {
        name: input.name,
        brand: input.brand || null,
        description: input.description,
        price: input.price,
        salePrice: input.salePrice,
        stock: input.stock,
        categoryId: input.categoryId,
        isPublished: input.isPublished,
        isFeatured: input.isFeatured,
        flashSaleId: input.flashSaleId,
        images: {
          create: input.images.map((image, index) => ({ url: image.url, sortOrder: index })),
        },
      },
    }),
  ]);

  revalidatePath("/products");
}

export async function deleteProduct(id: string) {
  await requireSession();
  await prisma.product.delete({ where: { id } });
  revalidatePath("/products");
}

export async function togglePublished(id: string, isPublished: boolean) {
  await requireSession();
  await prisma.product.update({ where: { id }, data: { isPublished } });
  revalidatePath("/products");
}
