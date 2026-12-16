"use server";

import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { sendMail } from "@/lib/mail";

const TOKEN_TTL_MS = 60 * 60 * 1000; // links are valid for 1 hour
const RESEND_COOLDOWN_MS = 60 * 1000; // at most one email per account per minute

const hashToken = (token: string) =>
  crypto.createHash("sha256").update(token).digest("hex");

export type ResetResult = { ok: true } | { ok: false; error: string };

/**
 * Always reports success, whether or not the email belongs to an account,
 * so the form can't be used to find out which emails are registered.
 */
export async function requestPasswordReset(email: string): Promise<ResetResult> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return { ok: false, error: "Enter your email address." };

  const user = await prisma.adminUser.findFirst({
    where: { email: { equals: normalized, mode: "insensitive" } },
  });

  if (user) {
    const recent = await prisma.passwordResetToken.findFirst({
      where: {
        adminUserId: user.id,
        createdAt: { gt: new Date(Date.now() - RESEND_COOLDOWN_MS) },
      },
    });

    if (!recent) {
      const token = crypto.randomBytes(32).toString("hex");
      await prisma.passwordResetToken.deleteMany({
        where: { adminUserId: user.id, usedAt: null },
      });
      await prisma.passwordResetToken.create({
        data: {
          adminUserId: user.id,
          tokenHash: hashToken(token),
          expiresAt: new Date(Date.now() + TOKEN_TTL_MS),
        },
      });

      const base = process.env.NEXTAUTH_URL ?? "http://localhost:3001";
      try {
        await sendMail({
          to: user.email,
          subject: "Reset your J's Deluxe back-office password",
          text:
            `Hi ${user.name},\n\n` +
            `Use this link to set a new password (valid for 1 hour):\n` +
            `${base}/reset-password?token=${token}\n\n` +
            `If you didn't ask for this, you can ignore this email — your password won't change.`,
        });
      } catch (err) {
        console.error("Password reset email failed:", err);
      }
    }
  }

  return { ok: true };
}

async function findValidToken(token: string) {
  if (!token) return null;
  const record = await prisma.passwordResetToken.findUnique({
    where: { tokenHash: hashToken(token) },
  });
  if (!record || record.usedAt || record.expiresAt < new Date()) return null;
  return record;
}

export async function isResetTokenValid(token: string): Promise<boolean> {
  return (await findValidToken(token)) !== null;
}

export async function resetPassword(input: {
  token: string;
  newPassword: string;
  confirmPassword: string;
}): Promise<ResetResult> {
  if (input.newPassword.length < 8)
    return { ok: false, error: "Password must be at least 8 characters." };
  if (input.newPassword !== input.confirmPassword)
    return { ok: false, error: "The passwords don't match." };

  const record = await findValidToken(input.token);
  if (!record)
    return {
      ok: false,
      error: "This reset link is invalid or has expired. Please request a new one.",
    };

  const passwordHash = await bcrypt.hash(input.newPassword, 10);
  await prisma.$transaction([
    prisma.adminUser.update({
      where: { id: record.adminUserId },
      data: { passwordHash },
    }),
    prisma.passwordResetToken.deleteMany({
      where: { adminUserId: record.adminUserId },
    }),
  ]);

  return { ok: true };
}
