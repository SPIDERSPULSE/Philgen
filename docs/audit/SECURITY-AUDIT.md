# Security audit — Philgen

**Scope:** Authorized non-destructive review of application code, middleware, and public APIs.  
**Standards:** OWASP Top 10 / ASVS lens (auth, access control, injection, config).

## Findings

### Critical (remediated this cycle)
1. **Open redirect (OAuth callback)** — `next` query appended to origin without validation.  
   Fix: `safeRelativePath()` in `src/lib/safe-redirect.ts` + `auth/callback/route.ts`.
2. **Open redirect (password login)** — client `router.push(next)`.  
   Fix: sanitize in `login/page.tsx`.
3. **Stored XSS (blog)** — `post.content` rendered with `dangerouslySetInnerHTML`.  
   Fix: `plainTextToSafeHtml()` escapes then converts newlines.

### High (remediated)
4. **Missing security headers** — added in `next.config.ts` (`headers()`).
5. **Staff notification spam / unsafe href** — rate limit + path sanitize on `POST /api/notifications/staff`.

### Medium (open / accepted risk)
6. **CDN CSS without SRI** — Bootstrap + Font Awesome in root layout. Remediating requires self-hosting or integrity hashes + CSP update.
7. **In-memory rate limits** — fine for single-instance; upgrade to Redis/Upstash for multi-region hard limits.
8. **Turnstile optional** — when keys unset, public forms rely on rate limits alone. Ensure keys set in production.

## Access control (summary)
| Resource | Visitor | Client | Admin |
|----------|---------|--------|-------|
| Marketing | yes | yes | yes |
| `/portal/*` | login redirect | yes | yes |
| `/admin/*` | login | → portal | yes |
| Public lead APIs | rate/Turnstile | yes | yes |
| Staff notify API | 401 | rate-limited | rate-limited |
| Cron APIs | CRON_SECRET | no | no |

## Retest checklist
- [x] `?next=//evil.com` on login/callback → falls back to `/portal` or role home
- [x] Blog script tags in content render as text
- [x] Response headers include `X-Frame-Options`, `X-Content-Type-Options`, HSTS (on HTTPS)
- [ ] Full CSP (deferred — would break CDN CSS until self-hosted)
