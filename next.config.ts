import type { NextConfig } from "next";

const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;

/*
 * Security headers for every route. No script-src: the page uses no inline
 * script nonces, and the CSP here only covers what needs no plumbing —
 * framing (clickjacking), plugins, <base> and form targets, and which origins
 * the video dialog may embed (vercel.live = Vercel's preview toolbar).
 */
const contentSecurityPolicy = [
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
  "frame-src https://www.youtube-nocookie.com https://player.vimeo.com https://vercel.live",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Only this project's images on the Sanity CDN — not any Sanity project's.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: sanityProjectId ? `/images/${sanityProjectId}/**` : "/images/**",
      },
    ],
    // Sanity asset URLs are content-addressed (a new upload = a new URL) and
    // local imports are hashed, so optimized variants can be cached for a year.
    minimumCacheTTL: 31_536_000,
    // dangerouslyAllowSVG stays off (removed): bundled .svg imports are served
    // unoptimized automatically, and CMS logos are rendered `unoptimized`, so
    // the optimizer never accepts SVG input (Next SVG advisories, Nov 2026).
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
