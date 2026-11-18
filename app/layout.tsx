import type { Metadata } from "next";
import { Archivo, Manrope, Michroma } from "next/font/google";
import "./globals.css";

/*
 * Fonts: free stand-ins for the licensed faces in Figma, wired behind CSS
 * variables so the licensed swap (RoadRadio, Acumin Pro Wide — flagged to
 * the lead) only touches this file. See app/globals.css @theme block.
 */
const display = Michroma({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display-face",
});

const sans = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-face",
});

const eyebrow = Manrope({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-eyebrow-face",
});

/*
 * Root layout. The reference pattern (async layout fetching Settings +
 * Navigation from Sanity, Header/Footer around children) lands with the
 * layout-shell slice of the foundation plan.
 */

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contract Power",
  description: "Contract intelligence for the people behind clean energy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${eyebrow.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
