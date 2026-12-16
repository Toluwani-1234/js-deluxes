"use client";

import { useState } from "react";
import Link from "next/link";
import { requestPasswordReset } from "@/actions/password-reset";

export default function ForgotPasswordPage() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError(null);
    try {
      const result = await requestPasswordReset(String(form.get("email")));
      if (result.ok) setSent(true);
      else setError(result.error);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-sand px-6">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="mb-1 text-2xl font-bold italic">Forgot password</h1>
        {sent ? (
          <>
            <p className="my-6 text-sm text-[#6d4557]">
              If that email belongs to an account, a reset link is on its way. It
              expires in 1 hour.
            </p>
            <Link href="/login" className="text-sm font-semibold text-clay hover:underline">
              Back to sign in
            </Link>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <p className="mb-6 text-sm text-[#8a6473]">
              Enter your email and we&apos;ll send you a link to set a new password.
            </p>
            <label className="field mb-6 block">
              Email
              <input name="email" type="email" required className="input" />
            </label>
            {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
            <button type="submit" disabled={busy} className="btn-primary w-full">
              {busy ? "Sending…" : "Send reset link"}
            </button>
            <Link
              href="/login"
              className="mt-4 block text-center text-sm text-[#8a6473] hover:underline">
              Back to sign in
            </Link>
          </form>
        )}
      </div>
    </main>
  );
}
