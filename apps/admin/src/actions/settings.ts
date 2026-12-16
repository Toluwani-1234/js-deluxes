"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { authOptions } from "@/lib/auth";
import type { OrderStatus } from "@js-deluxe/database";

async function requireSession() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
}

export async function updateSiteSettings(input: {
  announcementText: string;
  freeDeliveryOver: number;
  whatsappNumber: string;
  instagramUrl: string | null;
  tiktokUrl: string;
  bankName: string;
  bankAccountName: string;
  bankAccountNumber: string;
}) {
  await requireSession();
  const whatsappNumber = input.whatsappNumber
    .replace(/\D/g, "")
    .replace(/^0/, "234");
  await prisma.siteSettings.upsert({
    where: { id: "singleton" },
    update: { ...input, whatsappNumber },
    create: { id: "singleton", ...input, whatsappNumber },
  });
  revalidatePath("/settings");
  revalidatePath("/", "layout");
}

export async function updateOrderStatus(orderId: string, status: OrderStatus) {
  await requireSession();
  await prisma.order.update({ where: { id: orderId }, data: { status } });
  revalidatePath("/orders");
}

export async function archiveOrder(orderId: string) {
  await requireSession();
  await prisma.order.update({
    where: { id: orderId },
    data: { archivedAt: new Date() },
  });
  revalidatePath("/orders");
  revalidatePath("/dashboard");
}

export async function restoreOrder(orderId: string) {
  await requireSession();
  await prisma.order.update({
    where: { id: orderId },
    data: { archivedAt: null },
  });
  revalidatePath("/orders");
}
