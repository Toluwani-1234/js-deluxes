import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { Sidebar } from "@/components/Sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar userName={session.user?.email ?? ""} />

      <main className="min-w-0 flex-1 px-4 pb-8 pt-20 sm:px-6 md:px-10 md:py-8">
        {children}
      </main>
    </div>
  );
}
