import type { Metadata } from "next";
// import { Poppins } from "next/font/google";
import localFont from "next/font/local";
// CSS is processed by Next.js at build time and has no TypeScript declarations.
import "./globals.css";

// const sans = Poppins({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   variable: "--font-sans",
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
  title: "J's Deluxe — Back office",
  robots: { index: false, follow: false }, // never let this get indexed
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="font-sans text-[15px]">{children}</body>
    </html>
  );
}
