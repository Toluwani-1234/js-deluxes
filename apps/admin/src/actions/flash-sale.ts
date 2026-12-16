"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { authOptions } from "@/lib/auth";

async function requireSession() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
}

export async function createFlashSale(input: {
  name: string;
  endsAt: string | null;
}) {
  await requireSession();
  const sale = await prisma.flashSale.create({
    data: {
      name: input.name,
      endsAt: input.endsAt ? new Date(input.endsAt) : null,
    },
  });
  revalidatePath("/flash-sale");
  return sale.id;
}

/** Activating a sale deactivates every other one — the storefront only ever shows one at a time. */
export async function activateFlashSale(id: string) {
  await requireSession();
  await prisma.$transaction([
    prisma.flashSale.updateMany({
      where: { isActive: true },
      data: { isActive: false },
    }),
    prisma.flashSale.update({ where: { id }, data: { isActive: true } }),
  ]);
  revalidatePath("/flash-sale");
}

export async function deactivateFlashSale(id: string) {
  await requireSession();
  await prisma.flashSale.update({ where: { id }, data: { isActive: false } });
  revalidatePath("/flash-sale");
}

export async function setProductSalePrice(
  productId: string,
  flashSaleId: string | null,
  salePrice: number | null,
) {
  await requireSession();
  await prisma.product.update({
    where: { id: productId },
    data: { flashSaleId, salePrice },
  });
  revalidatePath("/flash-sale");
  revalidatePath("/products");
}

export async function deleteFlashSale(id: string) {
  await requireSession();

  await prisma.$transaction(async (tx) => {
    await tx.product.updateMany({
      where: {
        flashSaleId: id,
      },
      data: {
        flashSaleId: null,
        salePrice: null,
      },
    });

    await tx.flashSale.delete({
      where: {
        id,
      },
    });
  });

  revalidatePath("/flash-sale");
  revalidatePath("/products");
  revalidatePath("/new-arrivals");
  revalidatePath("/");
}
