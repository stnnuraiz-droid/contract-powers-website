import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";

import { CompareFooter, Footer, FooterSwitch } from "@/components/layout/footer";
import { HashLinkFallback } from "@/components/layout/hash-link-fallback";
import { Header } from "@/components/layout/header";
import { Spotlight } from "@/components/ui/spotlight";
import { getSettings } from "@/lib/sanity/settings";
import { getSiteUrl } from "@/lib/seo/site-url";
import { BRAND_NAME, brandName } from "@/lib/utils/brand";
import { bookingUrl, headerCtaLabel, loginUrl } from "@/lib/utils/site-links";

import "./globals.css";

/*
 * "Live Line" type system (.claude/knowledgebase/research/redesign/design-spec.md §3.2):
 * Archivo (variable, width axis — set semi-expanded for display, echoing the
 * logo's wide wordmark) and Inter for everything else — text, UI, labels and
 * figures. (A mono face for labels was dropped: the team found it "robotic".)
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

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const siteName = brandName(settings?.title) ?? BRAND_NAME;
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
  themeColor: "#0e0c0a",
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
      data-theme="warm"
      className={`${display.variable} ${sans.variable}`}
    >
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header
          items={[...(settings?.navigation?.items ?? []), ...(settings?.navigation?.pageLinks ?? [])]}
          loginUrl={loginUrl(settings?.loginUrl)}
          ctaLabel={headerCtaLabel(settings?.headerCtaLabel)}
          ctaUrl={bookingUrl(settings?.headerCtaUrl)}
        />
        <div className="site-main" id="main">
          {children}
        </div>
        {/* The Compare page closes with the old site's short comparison footer (footer.newSite.compare). */}
        <FooterSwitch
          standard={<Footer settings={settings} />}
          compare={
            settings?.footer?.newSite?.compare?.note ? <CompareFooter content={settings.footer.newSite.compare} /> : undefined
          }
        />
        <Spotlight />
        <HashLinkFallback />
      </body>
    </html>
  );
}
