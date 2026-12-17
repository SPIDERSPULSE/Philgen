# Audit remediation changelog

## 2026-12-17 — Security, SEO, a11y, conversion hardening

### Security
- Add `safeRelativePath` and use in login + OAuth callback
- Escape blog HTML body (`plainTextToSafeHtml`)
- Add security headers in `next.config.ts`
- Rate-limit + sanitize href on `POST /api/notifications/staff`

### SEO / performance / a11y
- Safer `siteConfig.url` fallback (Vercel / philgen.vercel.app)
- Clear placeholder social URLs
- Add `/projects*` to marketing sitemap routes
- Reduce Poppins weights; `display: swap`
- Blog cover + homepage project/transform image alts

### Conversion
- Welcome overlay → `/contact?intent=quote`
- Capacity CTA → `/contact?intent=site-visit`
- Google OAuth preserves return path

### Docs
- Added `docs/audit/*` inventory, register, security, SEO, roadmap, etc.
