import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Sygn Language — Decode the text. Match the vibe. Send with confidence.",
  description:
    "Paste her message and get smart reply options built on communication psychology with a zodiac twist. You approve every message — no auto-sending.",
};

export const viewport: Viewport = {
  themeColor: "#04060D",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
      <Analytics />
    </html>
  );
}
