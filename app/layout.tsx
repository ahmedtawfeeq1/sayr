import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/app/components/site-header";
import { SiteFooter } from "@/app/components/site-footer";

export const metadata: Metadata = {
  title: "سَيْر — خريطتك للعودة إلى الله",
  description:
    "ثلاثون يومًا، مرتّبةً كرحلة. في كلِّ يومٍ آيةٌ تَتأمَّلها، حديثٌ تَحفظه، درسٌ قصيرٌ مع عالمٍ تثقُ به، وسؤالٌ تكتبُ جوابَه في دفترك.",
  openGraph: {
    title: "سَيْر",
    description: "خريطتك للعودة إلى الله، خطوةً بخطوة.",
    locale: "ar",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="h-full">
      <head>
        {/* Sets data-theme from localStorage BEFORE React hydrates — no flash. */}
        <script src="/theme-boot.js" />
      </head>
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
