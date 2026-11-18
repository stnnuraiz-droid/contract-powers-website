import type { Metadata } from "next";
import "./globals.css";

/*
 * Root layout. The reference pattern (async layout fetching Settings +
 * Navigation from Sanity, Header/Footer around children) lands with the
 * design-system milestone; this skeleton keeps the quality gate green
 * until then.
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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
