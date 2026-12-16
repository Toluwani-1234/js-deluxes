import { prisma } from "@/lib/db";
import { SettingsClient } from "./SettingsClient";
import { ChangePasswordForm } from "./ChangePasswordForm";

export default async function SettingsPage() {
  const settings = await prisma.siteSettings.upsert({
    where: { id: "singleton" },
    update: {},
    create: { id: "singleton" },
  });

  return (
    <div>
      <h1 className="mb-8 text-2xl font-bold italic">Site settings</h1>
      <SettingsClient settings={settings} />
      <h2 className="mb-4 mt-10 text-lg font-bold italic">Account</h2>
      <ChangePasswordForm />
    </div>
  );
}
