import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "RankMog — Where Do You Rank?",
  description: "Find out your global percentile ranking across height, physique, money, strength, and social status.",
  keywords: ["ranking", "percentile", "stats", "looksmaxxing", "self improvement"],
  openGraph: {
    title: "RankMog — Where Do You Rank?",
    description: "Find out your global percentile ranking. Are you elite?",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white antialiased">
        <div className="scanline" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
