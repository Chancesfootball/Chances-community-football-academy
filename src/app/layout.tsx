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
  metadataBase: new URL(process.env.SITE_URL?.trim() || "https://chancesacademy.co.uk"),
  title: "Chances Community Football Academy | Free scholarship places for 12–16s in Sydenham (SE26) and Penge/Anerley (SE20)",
  description:
    "Chances Community Football Academy offers free scholarship places and free weekly football coaching for ages 12–16 in Sydenham (SE26) and Penge/Anerley (SE20). Structured 3-month blocks, 90-minute sessions.",
  applicationName: "Chances Community Football Academy",
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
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
