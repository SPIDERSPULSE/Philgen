# Defect register — Philgen

| ID | Page | Category | Finding | Severity | Status |
|----|------|----------|---------|----------|--------|
| SEC-01 | `/auth/callback` | Security | Open redirect via unvalidated `?next=` | Critical | Fixed |
| SEC-02 | `/login` | Security | Open redirect via `router.push(next)` | Critical | Fixed |
| SEC-03 | `/blog/[slug]` | Security | Stored XSS via unsanitized `dangerouslySetInnerHTML` | Critical | Fixed |
| SEC-04 | Global | Security | Missing security headers (HSTS, frame, nosniff) | High | Fixed |
| SEC-05 | `/api/notifications/staff` | Security | Any authed user can spam staff; no rate limit; unsafe href | High | Fixed |
| SEC-06 | Root layout | Security | CDN CSS without SRI | Medium | Open (deferred — Bootstrap migration) |
| SEC-07 | Rate limiter | Security | In-memory only (weak multi-instance) | Medium | Documented |
| SEO-01 | `siteConfig.url` | SEO | Localhost fallback breaks OG/sitemap on Vercel | High | Fixed |
| SEO-02 | Sitemap | SEO | Missing `/projects` hub + subpages | High | Fixed |
| SEO-03 | Social | SEO/UX | Placeholder platform social URLs | High | Fixed (cleared; WA only) |
| A11Y-01 | Blog cover | a11y | Empty `alt` on hero image | High | Fixed |
| A11Y-02 | Homepage projects/transforms | a11y | Empty decorative-as-content alts | High | Fixed |
| PERF-01 | Root layout | Performance | Poppins 9 weights | High | Fixed (4 weights + swap) |
| PERF-02 | Build | Quality | ESLint ignored during builds | Medium | Open (known FS hang) |
| UX-01 | Google OAuth | UX | Did not preserve `?next=` | High | Fixed |
| UX-02 | Welcome overlay | Conversion | CTA lacked intent | Medium | Fixed |
| UX-03 | Capacity CTA | Conversion | Label/intent mismatch risk | Medium | Fixed (site-visit) |
| UX-04 | Cards/responsive | UI | Full breakpoint matrix incomplete | Medium | Open |
| UX-05 | Portal onboarding | UX | Contract step permanently incomplete | Medium | Open |
| ADMIN-01 | Leads CRM | UX | Soft errors / assign migration | Medium | Partially fixed earlier |

## Severity legend
Critical → exploit/data loss · High → conversion/security/SEO impact · Medium → polish · Low → nice-to-have
