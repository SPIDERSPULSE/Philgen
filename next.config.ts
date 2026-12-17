import type { NextConfig } from "next";
import { SERVICE_SLUG_REDIRECTS } from "./src/lib/service-urls";

const serviceRedirects = Object.entries(SERVICE_SLUG_REDIRECTS).map(
  ([from, to]) => ({
    source: `/services/${from}`,
    destination: `/services/${to}`,
    permanent: true,
  }),
);

const nextConfig: NextConfig = {
  // Slow network FS + turbopack typecheck can hang; lint still runs in CI/dev.
  eslint: { ignoreDuringBuilds: true },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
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
