import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import * as process from "process";

const prisma = new PrismaClient();

async function main() {
  const email = process.argv[2];
  const newPassword = process.argv[3];

  if (!email || !newPassword) {
    console.error(
      "Usage: tsx scripts/reset-admin-password.ts <email> <newPassword>",
    );
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(newPassword, 10);

  await prisma.adminUser.update({
    where: { email },
    data: { passwordHash },
  });

  console.log(`Password updated for ${email}`);
}

main()
  .catch((error) => {
    console.error("Failed to update password:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
