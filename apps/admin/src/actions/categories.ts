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

function slugify(name: string) {
  return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export async function createCategory(input: { name: string; imageUrl: string | null }) {
  await requireSession();
  await prisma.category.create({
    data: { name: input.name, slug: slugify(input.name), imageUrl: input.imageUrl },
  });
  revalidatePath("/categories");
}

export async function updateCategory(id: string, input: { name: string; imageUrl: string | null }) {
  await requireSession();
  await prisma.category.update({
    where: { id },
    data: { name: input.name, imageUrl: input.imageUrl },
  });
  revalidatePath("/categories");
}

export async function deleteCategory(id: string) {
  await requireSession();
  const productCount = await prisma.product.count({ where: { categoryId: id } });
  if (productCount > 0) {
    throw new Error(`Can't delete — ${productCount} product(s) still use this category.`);
  }
  await prisma.category.delete({ where: { id } });
  revalidatePath("/categories");
}
