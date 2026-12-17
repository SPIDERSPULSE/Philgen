# 08 — URLs, Redirects, Headers & SEO

## Host canonicalization (`src/middleware.ts`)
- Canonical host: `philgen.vercel.app`
- Typo hosts (`phillgen.vercel.app`, `www.phillgen.vercel.app`) → 307 to `https://philgen.vercel.app/redirected?to=...`

## Rewrites & permanent redirects (`next.config.ts`)

### Rewrite
- `/sitemap` → `/html-sitemap`

### Legacy HTML redirects (308 permanent)
- `/about.html` → `/about`
- `/service.html` → `/services`
- `/project.html` → `/projects`
- `/contact.html` → `/contact`
- `/team.html` → `/team`
- `/blog.html` → `/blog`

### Legacy service slug redirects (308 permanent)
All 10 entries in `SERVICE_SLUG_REDIRECTS` (`src/lib/service-urls.ts`).

## Security headers (`next.config.ts`)
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`

## SEO & structured data
- `src/app/layout.tsx`: `metadataBase` from `siteConfig.url`, OpenGraph + Twitter card (`/og.jpg`), `LocalBusinessJsonLd`
- `src/app/sitemap.ts` / `marketingStaticRoutes` + dynamic slugs
- `src/app/(marketing)/team/[slug]/page.tsx`: `Person` JSON-LD
- Blog HTML sanitized via `src/lib/sanitize-html.ts`
