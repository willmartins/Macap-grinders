import type { NextConfig } from "next";
import { sanity } from "next-sanity/live/cache-life";

const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://challenges.cloudflare.com https://va.vercel-scripts.com https://cdn.vercel-insights.com https://core.sanity-cdn.com https://*.sanity.io",
  "style-src 'self' 'unsafe-inline' https://core.sanity-cdn.com",
  "img-src 'self' data: blob: https:",
  // Silent looping clips on the grinder pages are served from the Sanity CDN.
  "media-src 'self' https://cdn.sanity.io",
  // Studio 6.25 serves its design system fonts from design-system-static.sanity.io.
  "font-src 'self' data: https://core.sanity-cdn.com https://design-system-static.sanity.io",
  "connect-src 'self' https: wss:",
  "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://challenges.cloudflare.com https://*.sanity.io",
  "frame-ancestors 'self' https://*.sanity.io",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // No includeSubDomains: regional sites and drive.macap.it are run separately.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  // Set by `next upgrade --agent=security` for the 16.4.3 to 16.4.6 update.
  experimental: {
    agentUpgrade: "security",
  },
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // src/proxy.ts removes trailing slashes, so a macap.it address redirects once and not twice.
  skipTrailingSlashRedirect: true,
  cacheLife: {
    sanity,
  },
  images: {
    loader: "custom",
    loaderFile: "./src/sanity/lib/image-loader.ts",
    // Caps the srcset. The loader also refuses to ask for more pixels than the file has.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2400],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
