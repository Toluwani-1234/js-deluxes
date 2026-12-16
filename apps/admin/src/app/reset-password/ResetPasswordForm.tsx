"use client";

import { useState } from "react";
import Link from "next/link";
import { resetPassword } from "@/actions/password-reset";

export function ResetPasswordForm({ token }: { token: string }) {
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError(null);
    try {
      const result = await resetPassword({
        token,
        newPassword: String(form.get("newPassword")),
        confirmPassword: String(form.get("confirmPassword")),
      });
      if (result.ok) setDone(true);
      else setError(result.error);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <>
        <p className="my-6 text-sm text-green-700">
          Password updated. You can sign in with it now.
        </p>
        <Link href="/login" className="btn-primary block w-full text-center">
          Go to sign in
        </Link>
      </>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <p className="mb-6 text-sm text-[#8a6473]">Choose a password of at least 8 characters.</p>
      <label className="field mb-4 block">
        New password
        <input
          name="newPassword"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          className="input"
        />
      </label>
      <label className="field mb-6 block">
        Confirm new password
        <input
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          className="input"
        />
      </label>
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={busy} className="btn-primary w-full">
        {busy ? "Saving…" : "Save new password"}
      </button>
    </form>
  );
}
