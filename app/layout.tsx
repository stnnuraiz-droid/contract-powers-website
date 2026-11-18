import type { Metadata, Viewport } from "next";
import { Archivo, Manrope, Michroma } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { getSettings } from "@/lib/sanity/settings";
import { getSiteUrl } from "@/lib/seo/site-url";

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

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const siteName = settings?.title ?? "Contract Power";
  const siteUrl = getSiteUrl(settings?.siteUrl);
  return {
    ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
    title: { default: siteName, template: `%s | ${siteName}` },
    description:
      settings?.description ??
      "Contract intelligence for the people behind clean energy.",
    applicationName: siteName,
  };
}

export const viewport: Viewport = {
  themeColor: "#1d262e",
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSettings();

  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${eyebrow.variable}`}
    >
      <body>
        <Header settings={settings} />
        <div className="site-main">{children}</div>
        <Footer settings={settings} />
      </body>
    </html>
  );
}
