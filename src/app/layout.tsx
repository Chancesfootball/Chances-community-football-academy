import type { Metadata } from "next";
import { Nunito_Sans, Oswald } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const nunito = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chances Community Football Academy | Free football in SE26 & SE20",
  description:
    "Free weekly football training for 12–16s in Sydenham and Penge. Structured 12-week blocks, qualified coaching, confidence and community — no fees, no barriers.",
  applicationName: "Chances Community Football Academy",
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body className={`${oswald.variable} ${nunito.variable}`}>{children}</body>
    </html>
  );
}
