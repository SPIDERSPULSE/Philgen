# 01 — Overview

## What Philgen is

Philgen Constructions is an engineer-led construction and project-delivery company serving Nairobi, Juja, Kiambu, and Greater Nairobi. The web product is a **marketing site + client portal + staff admin** on one Next.js codebase.

## Product areas

| Area | Route group | Who |
|------|-------------|-----|
| Marketing website | `src/app/(marketing)` | Public |
| Auth | `src/app/(auth)` + `/auth/callback` | Public → session |
| Client portal | `src/app/portal` | Authenticated clients |
| Admin / CRM / CMS | `src/app/admin` | Admin / superadmin |
| Public APIs | `src/app/api` | Mixed (rate-limited / secret) |
| Search / redirects | `/search`, `/redirected` | Public utility |

## Layout chrome (marketing)

Rendered by `src/app/(marketing)/layout.tsx`:

1. **MarketingChrome** — skip link, Call/Quote floats (desktop), WhatsApp + back-to-top, cookie banner, exit-intent, welcome overlay  
2. **AnnouncementBanner** — active row from `philgen_announcements`  
3. **SiteHeader** — yellow top contact bar (desktop) + navy nav  
4. **Main** — page content  
5. **SiteFooter** — contact, CTAs, legal  
6. **MobileBottomNav** — Home · Quote · Call · WhatsApp  

## Conversion intent mapping

| Intent | Entry | Destination |
|--------|-------|-------------|
| Quote | Header CTA, floats, footer | `/contact` or `/contact?intent=quote` |
| Site visit | Hero availability chip | `/contact?intent=site-visit` |
| Call | Top bar, floats, bottom nav | `tel:+254798436384` |
| WhatsApp | Float / bottom nav | `wa.me` via `src/lib/whatsapp.ts` |
| Estimate | Services menu / resources | `/estimator` |
| Portal | Header “Client login” | `/login` → `/portal` |

## Source-of-truth files

| Concern | File |
|---------|------|
| Brand / services / team / FAQs / hero | `src/lib/site.ts` |
| Homepage sections | `src/lib/home-content.ts` |
| Locations / specialties / toolkit / process | `src/lib/marketing-content.ts` |
| Portfolio / case studies / project hubs | `src/lib/projects.ts` |
| Main nav | `src/lib/nav.ts` |
| Service URL canon + redirects | `src/lib/service-urls.ts` |
| Team DB merge | `src/lib/team.ts` |
| Next redirects / headers | `next.config.ts` |
| Host typo + session | `src/middleware.ts` |
