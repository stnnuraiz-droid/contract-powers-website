import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono, Inter } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Spotlight } from "@/components/ui/spotlight";
import { getSettings } from "@/lib/sanity/settings";
import { getSiteUrl } from "@/lib/seo/site-url";

import "./globals.css";

/*
 * "Live Line" type system (.claude/knowledgebase/research/redesign/design-spec.md §3.2):
 * Archivo (variable, width axis — set semi-expanded for display, echoing the
 * logo's wide wordmark), Inter for text/UI, Geist Mono for labels and citations.
 */
const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display-face",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans-face",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-face",
  display: "swap",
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
  themeColor: "#05080e",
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
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header
          items={settings?.navigation?.items ?? []}
          loginUrl={settings?.loginUrl}
          ctaLabel={settings?.headerCtaLabel ?? "Book a demo"}
          ctaUrl={settings?.headerCtaUrl ?? "#demo"}
        />
        <div className="site-main" id="main">
          {children}
        </div>
        <Footer settings={settings} />
        <Spotlight />
      </body>
    </html>
  );
}
