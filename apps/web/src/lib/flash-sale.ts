import { prisma } from "./db";

/**
 * The seller toggles a FlashSale's `isActive` flag from the admin back office.
 * The storefront never hardcodes "is there a sale" — it always asks the DB.
 * Optional startsAt/endsAt let a sale be scheduled and auto-expire even if
 * she forgets to switch it off.
 */
export async function getActiveFlashSale() {
  const now = new Date();
  return prisma.flashSale.findFirst({
    where: {
      isActive: true,
      AND: [
        { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
        { OR: [{ endsAt: null }, { endsAt: { gte: now } }] },
      ],
    },
    orderBy: { updatedAt: "desc" },
  });
}
