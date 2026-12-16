import { prisma } from "@/lib/db";
import { FlashSaleClient } from "./FlashSaleClient";

export default async function FlashSalePage() {
  const sales = await prisma.flashSale.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold italic">Flash sale</h1>
      <FlashSaleClient sales={sales} />
    </div>
  );
}
