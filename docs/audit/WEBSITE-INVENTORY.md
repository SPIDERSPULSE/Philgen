# Website inventory — Philgen

**Repo:** `E:\Codebases clients\Philgen`  
**Stack:** Next.js 15.5.29, React 19.1, Supabase SSR, Tailwind 4, Zod, Framer Motion  
**Production / preview:** https://philgen.vercel.app/  
**Git default branch:** `master` (treated as production-ready line; governance aliases: main≈master)

## Route groups

### Marketing (public)
`/`, `/about`, `/accessibility`, `/blog`, `/blog/[slug]`, `/blog/category/[slug]`, `/careers`, `/contact`, `/cookies`, `/estimator`, `/faq`, `/for-businesses`, `/for-developers`, `/for-homeowners`, `/guarantee`, `/html-sitemap`, `/locations`, `/locations/[city]`, `/maintenance`, `/portfolio`, `/portfolio/[slug]`, `/privacy`, `/process`, `/projects` (+ case-studies, current, past, future, site-reports, quality-assurance), `/resources`, `/services`, `/services/[slug]`, `/specialties`, `/specialties/[slug]`, `/team`, `/team/[slug]`, `/testimonials`, `/thank-you`, `/toolkit`, `/toolkit/[slug]`, `/terms`, `/why-philgen`

### Auth
`/login`, `/signup`, `/forgot-password`, `/logout`, `/auth/callback`

### Portal (authenticated)
`/portal` and nested: billing, documents, knowledge, messages, notifications, onboarding, profile, projects, referrals, request-project, settings, snags, tickets, change-email

### Admin (admin / superadmin)
`/admin` and nested CRM/content: analytics, audit, blog, clients, content, expenses, invoices, leads, media, notifications, projects, quotes, redirects, services, settings, team, tickets, users, vendors

### API
`/api/leads`, `/api/newsletter`, `/api/estimator`, `/api/testimonials`, `/api/tickets`, `/api/notifications/*`, `/api/invoices/[id]/checkout`, `/api/cron/*`, project messages

### Other
`/search`, `/redirected`

## Roles
| Role | Access |
|------|--------|
| Visitor | Marketing + public APIs (rate/Turnstile limited) |
| Client | Portal |
| Admin / superadmin | Admin + Portal |

## Integrations
Supabase Auth + DB, Cloudflare Turnstile (optional), WhatsApp deep links, Vercel hosting + cron, Google OAuth (optional)

## Conversion chrome
Header (yellow top bar + navy nav), Call/Quote/WhatsApp floats, mobile bottom nav, welcome overlay, exit-intent, cookie banner, footer CTA band
