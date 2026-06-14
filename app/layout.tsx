import type { Metadata } from "next";
import { Zen_Maru_Gothic } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const zenMaru = Zen_Maru_Gothic({
  weight: ["400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-zen-maru",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://saboriman.vercel.app",
  ),
  title: "さぼり16診断｜あなたのサボり癖、動物でいうと？",
  description:
    "16問・3分で、あなたの「サボり癖」を16種類のサボり動物で診断。完璧主義のあなたも、誘惑に弱いあなたも、ぜんぶ肯定します。",
  openGraph: {
    title: "さぼり16診断｜あなたのサボり癖、動物でいうと？",
    description:
      "16問・3分で、あなたの「サボり癖」を16種類のサボり動物で診断。",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${zenMaru.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-dusk">
        {children}
        <Analytics />
      </body>
    </html>
  );
}