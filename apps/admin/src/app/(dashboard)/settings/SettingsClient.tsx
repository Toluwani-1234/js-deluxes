"use client";

import { useState } from "react";
import { updateSiteSettings } from "@/actions/settings";

type Settings = {
  announcementText: string;
  freeDeliveryOver: number;
  whatsappNumber: string;
  instagramUrl: string | null;
  tiktokUrl: string;
  bankName: string;
  bankAccountName: string;
  bankAccountNumber: string;
};

export function SettingsClient({ settings }: { settings: Settings }) {
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSaving(true);
    await updateSiteSettings({
      announcementText: String(form.get("announcementText")),
      freeDeliveryOver: Number(form.get("freeDeliveryOver")),
      whatsappNumber: String(form.get("whatsappNumber")),
      instagramUrl: String(form.get("instagramUrl") ?? "") || null,
      tiktokUrl: String(form.get("tiktokUrl")),
      bankName: String(form.get("bankName")),
      bankAccountName: String(form.get("bankAccountName")),
      bankAccountNumber: String(form.get("bankAccountNumber")),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg space-y-5 rounded-2xl border border-line bg-white p-6">
      <label className="field block">
        Top announcement bar text
        <input name="announcementText" defaultValue={settings.announcementText} className="input" />
      </label>
      <label className="field block">
        Free delivery threshold (₦)
        <input name="freeDeliveryOver" type="number" defaultValue={settings.freeDeliveryOver} className="input" />
      </label>
      <label className="field block">
        WhatsApp number (with country code, no +)
        <input name="whatsappNumber" defaultValue={settings.whatsappNumber} className="input" />
      </label>
      <label className="field block">
        Instagram URL (optional)
        <input name="instagramUrl" defaultValue={settings.instagramUrl ?? ""} className="input" />
      </label>
      <label className="field block">
        TikTok URL
        <input name="tiktokUrl" defaultValue={settings.tiktokUrl} className="input" />
      </label>

      <div className="border-t border-line pt-5">
        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-clay">
          Bank transfer details
        </p>
        <p className="mb-4 -mt-2 text-xs text-[#a9788c]">
          Shown to customers at checkout so they can pay by transfer — there&apos;s no card
          payment gateway on this site.
        </p>
        <div className="space-y-5">
          <label className="field block">
            Bank name
            <input name="bankName" defaultValue={settings.bankName} placeholder="e.g. GTBank" className="input" />
          </label>
          <label className="field block">
            Account name
            <input name="bankAccountName" defaultValue={settings.bankAccountName} className="input" />
          </label>
          <label className="field block">
            Account number
            <input name="bankAccountNumber" defaultValue={settings.bankAccountNumber} className="input" />
          </label>
        </div>
      </div>

      <button type="submit" disabled={saving} className="btn-primary">
        {saving ? "Saving…" : "Save settings"}
      </button>
      {saved && <p className="text-sm text-green-700">Saved.</p>}
    </form>
  );
}
