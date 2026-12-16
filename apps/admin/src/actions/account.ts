"use server";

import { getServerSession } from "next-auth";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { authOptions } from "@/lib/auth";

export type ChangePasswordResult = { ok: true } | { ok: false; error: string };

export async function changePassword(input: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}): Promise<ChangePasswordResult> {
  const session = await getServerSession(authOptions);
  const email = session?.user?.email;
  if (!email) return { ok: false, error: "You need to be signed in." };

  const { currentPassword, newPassword, confirmPassword } = input;

  if (newPassword.length < 8)
    return { ok: false, error: "New password must be at least 8 characters." };
  if (newPassword !== confirmPassword)
    return { ok: false, error: "The new passwords don't match." };
  if (newPassword === currentPassword)
    return {
      ok: false,
      error: "New password must be different from the current one.",
    };

  const user = await prisma.adminUser.findUnique({ where: { email } });
  if (!user) return { ok: false, error: "Account not found." };

  const matches = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!matches) return { ok: false, error: "Current password is incorrect." };

  await prisma.adminUser.update({
    where: { id: user.id },
    data: { passwordHash: await bcrypt.hash(newPassword, 10) },
  });

  return { ok: true };
}
