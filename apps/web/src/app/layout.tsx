import type { Metadata } from "next";
// import { Poppins, Cormorant_Garamond } from "next/font/google";
import localFont from "next/font/local";
import NextTopLoader from "nextjs-toploader";
import "./globals.css";
import { Header } from "@/components/Header";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { prisma } from "@/lib/db";

// const sans = Poppins({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   variable: "--font-sans",
// });
// const serif = Cormorant_Garamond({
//   subsets: ["latin"],
//   weight: ["600", "700"],
//   variable: "--font-serif",
// });

const sans = localFont({
  variable: "--font-sans",
  src: [
    {
      path: "../../public/fonts/poppins-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/poppins-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/poppins-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/poppins-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  title: "J's Deluxe | Premium fashion, beauty & lifestyle",
  description:
    "J's Deluxe â€” premium fashion, beauty and lifestyle finds, delivered across Nigeria.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: "singleton" },
  });

  return (
    <html lang="en" className={`${sans.variable} ${sans.variable}`}>
      <body className="font-sans text-[15px]">
        <NextTopLoader color="#c65d80" showSpinner={false} height={3} />
        <Header announcementText={settings?.announcementText ?? ""} />
        {children}
        <Footer
          tiktokUrl={
            settings?.tiktokUrl ?? "https://www.tiktok.com/@js_deluxe_ng"
          }
          instagramUrl={settings?.instagramUrl}
          whatsappNumber={settings?.whatsappNumber ?? "2349034175622"}
        />
        <CartDrawer />
      </body>
    </html>
  );
}
