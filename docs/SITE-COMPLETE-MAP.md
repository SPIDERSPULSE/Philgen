# Philgen — Complete Site Map & Content Atlas

**Generated from codebase:** `E:\Codebases clients\Philgen`  
**Live preview:** https://philgen.vercel.app/  
**Canonical host:** `philgen.vercel.app` (typo host `phillgen.vercel.app` redirects via `/redirected`)  
**Stack:** Next.js 15.5 · React 19 · Supabase · Tailwind 4 · Zod · Framer Motion · Vercel  
**Default branch:** `master`

This document is the master atlas. Deeper detail lives in:

| Doc | Purpose |
|-----|---------|
| [site/01-OVERVIEW.md](./site/01-OVERVIEW.md) | Product areas, roles, chrome |
| [site/02-ROUTE-MAP.md](./site/02-ROUTE-MAP.md) | Every URL / page / API |
| [site/03-CONTENT-AND-NAV.md](./site/03-CONTENT-AND-NAV.md) | Navigation, homepage, marketing copy sources |
| [site/04-SERVICES-AND-PRICING.md](./site/04-SERVICES-AND-PRICING.md) | Full service catalog + KES guides |
| [site/05-PROJECTS-AND-PORTFOLIO.md](./site/05-PROJECTS-AND-PORTFOLIO.md) | Portfolio, case studies, project hubs |
| [site/06-DATA-MODEL.md](./site/06-DATA-MODEL.md) | Supabase tables & content fallbacks |
| [site/07-AUTH-PORTAL-ADMIN.md](./site/07-AUTH-PORTAL-ADMIN.md) | Auth, portal, admin surfaces |
| [site/08-URLS-REDIRECTS-SEO.md](./site/08-URLS-REDIRECTS-SEO.md) | Redirects, sitemap, SEO |
| [site/09-TECH-AND-ENV.md](./site/09-TECH-AND-ENV.md) | Env vars, scripts, integrations |
| [audit/](./audit/) | Security / SEO / defect audit trail |

---

## 1. Mental model

```
┌─────────────────────────────────────────────────────────────┐
│  MARKETING (public)                                         │
│  Home · Services · Projects · Company · Insights · Contact  │
├─────────────────────────────────────────────────────────────┤
│  AUTH                                                       │
│  /login · /signup · /forgot-password · /auth/callback       │
├──────────────────────┬──────────────────────────────────────┤
│  CLIENT PORTAL       │  ADMIN / STAFF                       │
│  /portal/*           │  /admin/*                            │
│  projects, tickets,  │  CRM, CMS, invoices, leads, users    │
│  billing, docs       │                                      │
├──────────────────────┴──────────────────────────────────────┤
│  APIs + Cron  ·  Supabase Auth/DB  ·  Vercel hosting        │
└─────────────────────────────────────────────────────────────┘
```

**Content sources (priority):**
1. **Supabase tables** when rows exist (blog, testimonials, team overlays, leads, CRM…)
2. **Code fallbacks** in `src/lib/site.ts`, `home-content.ts`, `marketing-content.ts`, `projects.ts` when DB is empty

---

## 2. Quick URL index (marketing)

| Area | Paths |
|------|--------|
| Home | `/` |
| Services hub | `/services`, `/services/[slug]` (13 slugs) |
| Estimator / process | `/estimator`, `/process`, `/maintenance` |
| Projects hub | `/projects`, `/projects/case-studies`, `/current`, `/past`, `/future`, `/site-reports`, `/quality-assurance` |
| Portfolio | `/portfolio`, `/portfolio/[slug]` |
| Company | `/about`, `/team`, `/team/[slug]`, `/why-philgen`, `/locations`, `/locations/[city]`, `/contact`, `/careers`, `/guarantee` |
| Audiences | `/for-homeowners`, `/for-businesses`, `/for-developers` |
| Insights | `/blog`, `/blog/[slug]`, `/blog/category/[slug]`, `/faq`, `/resources`, `/testimonials`, `/specialties`, `/specialties/[slug]`, `/toolkit`, `/toolkit/[slug]` |
| Legal / a11y | `/privacy`, `/terms`, `/cookies`, `/accessibility` |
| Utility | `/thank-you`, `/html-sitemap` (= `/sitemap`), `/search`, `/redirected` |

---

## 3. Service slug map (canonical)

| Slug | Title | Path |
|------|-------|------|
| `consultation` | Construction Consultation | `/services/consultation` |
| `supervision` | Site Supervision | `/services/supervision` |
| `project-management` | Project Management | `/services/project-management` |
| `construction` | Construction & Renovation | `/services/construction` |
| `design` | Architectural & Structural Design | `/services/design` |
| `finishing` | Interior & Exterior Finishing | `/services/finishing` |
| `civil` | Civil & Structural Engineering | `/services/civil` |
| `landscaping` | Landscaping & Outdoor Development | `/services/landscaping` |
| `mep` | Electrical & Mechanical Installations | `/services/mep` |
| `maintenance` | Building & Site Maintenance | `/services/maintenance` |
| `drainage` | Water & Drainage Systems | `/services/drainage` |
| `roads` | Road & Pavement Works | `/services/roads` |
| `steel` | Steel Fabrication | `/services/steel` |

Legacy long slugs permanently redirect (see `src/lib/service-urls.ts` + `next.config.ts`).

---

## 4. Navigation map (`src/lib/nav.ts`)

```
Home
Services → All · Consultation · Supervision · PM · Construction · Estimator · Process
Projects → Overview · Case Studies · Current · Past · Future · Site Reports · QA
Company  → Story · Team · Why Philgen · Locations · Contact
Insights → Blog · FAQ · Resources · Testimonials
```

Header chrome: yellow contact top bar (desktop) + navy sticky nav · mobile bottom nav (Home / Quote / Call / WhatsApp) · Call/Quote floats (desktop) · WhatsApp + back-to-top.

---

## 5. Team map

| Slug | Name | Role (fallback) |
|------|------|-----------------|
| `phillip-kihara` | Phillip Kihara | Practicing Civil & Structural Engineer · CEO & Delivery Lead |
| `gideon-matito` | Gideon Matito | Practicing Civil Engineer · Site & Programme Lead |

DB overlay: `philgen_team_members` (name, role, title, image_url, socials).

---

## 6. Portfolio / project projections

Fallback portfolio slugs (also used as case-study keys):

| Slug | Status (fallback) | Type |
|------|-------------------|------|
| `nairobi-home-extension-supervision` | past | supervision |
| `feasibility-consultation-kiambu` | past | consultation |
| `commercial-fitout-pm` | current | project-management |
| `sample-4` | past | general |
| `sample-5` | current | general |
| `sample-6` | future | consultation |

Project hub pages project the same catalog through different lenses (current / past / future / QA / reports).

---

## 7. Location map

| Slug | City |
|------|------|
| `nairobi` | Nairobi |
| `juja` | Juja |
| `mombasa` | Mombasa |
| `kisumu` | Kisumu |
| `nakuru` | Nakuru |
| `eldoret` | Eldoret |

---

## 8. Data tables (code-referenced)

`philgen_profiles`, `philgen_projects`, `philgen_project_documents`, `philgen_project_milestones`, `philgen_messages`, `philgen_leads`, `philgen_quotes`, `philgen_invoices`, `philgen_expenses`, `philgen_tickets`, `philgen_ticket_messages`, `philgen_canned_replies`, `philgen_notifications`, `philgen_blog_posts`, `philgen_testimonials`, `philgen_faqs`, `philgen_announcements`, `philgen_services`, `philgen_specialties`, `philgen_locations`, `philgen_toolkit_assets`, `philgen_team_members`, `philgen_media`, `philgen_vendors`, `philgen_redirects`, `philgen_site_settings`, `philgen_estimator_config`, `philgen_newsletter_subscribers`, `philgen_snag_items`, `philgen_change_orders`, `philgen_client_notes`, `philgen_referrals`, `philgen_activity_log`, `philgen_keepalive` (+ related), cookie/welcome/impersonation client keys.

---

## 9. Roles

| Role | Surfaces |
|------|----------|
| Visitor | Marketing + public APIs (rate / Turnstile limited) |
| Client | `/portal/*` |
| Admin / superadmin | `/admin/*` (+ portal; impersonation) |

---

## 10. Contact / brand constants (`siteConfig`)

- **Name:** Philgen · **Legal:** Philgen Constructions Ltd  
- **Phone:** +254798436384 · **Email:** info@philgenconstructions.co.ke  
- **Service area:** Nairobi · Juja · Kiambu · Greater Nairobi metro  
- **Hours:** Mon–Fri, 8:00 am – 9:00 pm  
- **Stats (honest public counters):** 47 specialists · 9 happy clients · 13 completed · 2 active  

---

*Keep this atlas updated when routes, services, or tables change. Prefer editing the focused files under `docs/site/` then refreshing this summary.*
