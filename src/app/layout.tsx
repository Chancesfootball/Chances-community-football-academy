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
    "Free weekly 90-minute football sessions in structured 3-month blocks for players aged 12–16 in SE26 and SE20.",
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
