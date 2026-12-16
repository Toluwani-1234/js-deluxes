import Link from "next/link";
import { isResetTokenValid } from "@/actions/password-reset";
import { ResetPasswordForm } from "./ResetPasswordForm";

export const dynamic = "force-dynamic";

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: { token?: string };
}) {
  const token = searchParams.token ?? "";
  const valid = await isResetTokenValid(token);

  return (
    <main className="flex min-h-screen items-center justify-center bg-sand px-6">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="mb-1 text-2xl font-bold italic">Set a new password</h1>
        {valid ? (
          <ResetPasswordForm token={token} />
        ) : (
          <>
            <p className="my-6 text-sm text-red-600">
              This reset link is invalid or has expired.
            </p>
            <Link
              href="/forgot-password"
              className="text-sm font-semibold text-clay hover:underline">
              Request a new link
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
