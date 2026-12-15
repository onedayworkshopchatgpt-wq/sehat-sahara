import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Hostinger build sandbox blocks loopback sockets; run PostCSS in worker threads instead
  experimental: { turbopackPluginRuntimeStrategy: "workerThreads" },
  images: { formats: ["image/avif", "image/webp"] },
  /* The Sindhi and Roman Urdu versions were removed: send old links to the English pages */
  async redirects() {
    return [
      /* One address only: www.sehatsahara.com -> sehatsahara.com */
      { source: "/:path*", has: [{ type: "host", value: "www.sehatsahara.com" }], destination: "https://sehatsahara.com/:path*", permanent: true },
      { source: "/sd", destination: "/", permanent: true },
      { source: "/sd/:path*", destination: "/:path*", permanent: true },
      { source: "/roman", destination: "/", permanent: true },
      { source: "/roman/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache" }] },
    ];
  },
};

export default withNextIntl(nextConfig);
