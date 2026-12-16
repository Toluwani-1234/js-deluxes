// packages/database/prisma/seed.ts
// Run with: pnpm db:seed
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.siteSettings.upsert({
    where: { id: "singleton" },
    update: {},
    create: { id: "singleton", whatsappNumber: "2349034175622" },
  });

  const categories = [
    { name: "Jewelry", slug: "jewelry", sortOrder: 0 },
    { name: "Fashion", slug: "fashion", sortOrder: 1 },
    { name: "Beauty", slug: "beauty", sortOrder: 2 },
    { name: "Home & Living", slug: "home-living", sortOrder: 3 },
    { name: "Wigs", slug: "wigs", sortOrder: 4 },
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    });
  }

  const ownerEmail = process.env.SEED_ADMIN_EMAIL ?? "owner@jsdeluxe.ng";
  const ownerPassword = process.env.SEED_ADMIN_PASSWORD ?? "ChangeMe123!";

  await prisma.adminUser.upsert({
    where: { email: ownerEmail },
    update: {},
    create: {
      name: "Store Owner",
      email: ownerEmail,
      passwordHash: await bcrypt.hash(ownerPassword, 10),
      role: "OWNER",
    },
  });

  console.log(`Seed complete. Admin login: ${ownerEmail} / ${ownerPassword}`);
  console.log("Change this password immediately after first login.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
