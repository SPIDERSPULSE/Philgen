import type { NextConfig } from "next";
import { SERVICE_SLUG_REDIRECTS } from "./src/lib/service-urls";

const serviceRedirects = Object.entries(SERVICE_SLUG_REDIRECTS).map(
  ([from, to]) => ({
    source: `/services/${from}`,
    destination: `/services/${to}`,
    permanent: true,
  }),
);

const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/$/, "") ?? "";
const google = "https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.g.doubleclick.net https://www.googleadservices.com https://www.google.com";
const meta = "https://connect.facebook.net https://www.facebook.com";

/** Where the browser may load from. Pages are cached, so inline scripts can't carry a per-visit nonce. */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com ${google} ${meta}${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self' ${supabase} ${supabase.replace(/^http/, "ws")} ${google} ${meta}${process.env.NODE_ENV === "development" ? " ws:" : ""}`,
  "media-src 'self' blob: https:",
  "frame-src https://challenges.cloudflare.com https://td.doubleclick.net https://www.googletagmanager.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://checkout.stripe.com",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Slow network FS + turbopack typecheck can hang; lint still runs in CI/dev.
  eslint: { ignoreDuringBuilds: true },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      ...["/admin/:path*", "/portal/:path*"].map((source) => ({
        source,
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      })),
    ];
  },
  async rewrites() {
    return [
      { source: "/sitemap", destination: "/html-sitemap" },
    ];
  },
  async redirects() {
    return [
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/service.html", destination: "/services", permanent: true },
      { source: "/project.html", destination: "/projects", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/team.html", destination: "/team", permanent: true },
      { source: "/blog.html", destination: "/blog", permanent: true },
      ...serviceRedirects,
    ];
  },
};

export default nextConfig;
