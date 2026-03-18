import type { Metadata } from "next";
import { Inter, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { BottomNav } from "@/components/BottomNav";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-noto-arabic",
  subsets: ["arabic"],
});

export const metadata: Metadata = {
  title: "Velvury | Timeless Fashion for Every Celebration",
  description: "Velvury.pk - Discover premium and festive clothing in Pakistan.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${notoSansArabic.variable} antialiased bg-[var(--bg)] text-gray-900 font-sans pb-16 md:pb-0`}
      >
        <main className="min-h-screen">
          {children}
        </main>
        <FloatingWhatsApp />
        <BottomNav />
      </body>
    </html>
  );
}
