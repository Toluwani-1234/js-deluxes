"use client";

import { useRef, useState } from "react";
import { changePassword } from "@/actions/account";

export function ChangePasswordForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError(null);
    setDone(false);
    try {
      const result = await changePassword({
        currentPassword: String(form.get("currentPassword")),
        newPassword: String(form.get("newPassword")),
        confirmPassword: String(form.get("confirmPassword")),
      });
      if (result.ok) {
        formRef.current?.reset();
        setDone(true);
        setTimeout(() => setDone(false), 4000);
      } else {
        setError(result.error);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="max-w-lg space-y-5 rounded-2xl border border-line bg-white p-6">
      <p className="text-xs font-bold uppercase tracking-widest text-clay">
        Change password
      </p>
      <label className="field block">
        Current password
        <input
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          required
          className="input"
        />
      </label>
      <label className="field block">
        New password (at least 8 characters)
        <input
          name="newPassword"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          className="input"
        />
      </label>
      <label className="field block">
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
      <button type="submit" disabled={busy} className="btn-primary">
        {busy ? "Updating…" : "Update password"}
      </button>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {done && <p className="text-sm text-green-700">Password updated.</p>}
    </form>
  );
}
