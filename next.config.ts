import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Slow network FS + turbopack typecheck can hang; lint still runs in CI/dev.
  eslint: { ignoreDuringBuilds: true },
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
    ];
  },
};

export default nextConfig;
