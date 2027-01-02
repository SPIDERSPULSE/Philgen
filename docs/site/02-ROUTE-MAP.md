# 02 — Complete Route Map

Every page and API route discovered in `src/app/`.

## Marketing pages (`src/app/(marketing)`)

| Route | File | Notes |
|-------|------|-------|
| `/` | `(marketing)/page.tsx` | Homepage |
| `/about` | `(marketing)/about/page.tsx` | Company story |
| `/accessibility` | `(marketing)/accessibility/page.tsx` | A11y statement |
| `/blog` | `(marketing)/blog/page.tsx` | Blog index |
| `/blog/[slug]` | `(marketing)/blog/[slug]/page.tsx` | Post detail (sanitized HTML) |
| `/blog/category/[slug]` | `(marketing)/blog/category/[slug]/page.tsx` | Category archive |
| `/careers` | `(marketing)/careers/page.tsx` | Careers |
| `/contact` | `(marketing)/contact/page.tsx` | Lead / quote / site-visit form |
| `/cookies` | `(marketing)/cookies/page.tsx` | Cookie policy |
| `/estimator` | `(marketing)/estimator/page.tsx` | Interactive cost estimator |
| `/faq` | `(marketing)/faq/page.tsx` | FAQ |
| `/for-businesses` | `(marketing)/for-businesses/page.tsx` | Commercial audience |
| `/for-developers` | `(marketing)/for-developers/page.tsx` | Developer / investor audience |
| `/for-homeowners` | `(marketing)/for-homeowners/page.tsx` | Homeowner audience |
| `/guarantee` | `(marketing)/guarantee/page.tsx` | Workmanship guarantee |
| `/html-sitemap` | `(marketing)/html-sitemap/page.tsx` | Also served at `/sitemap` via rewrite |
| `/locations` | `(marketing)/locations/page.tsx` | Locations index |
| `/locations/[city]` | `(marketing)/locations/[city]/page.tsx` | City landing (`nairobi`, `juja`, …) |
| `/maintenance` | `(marketing)/maintenance/page.tsx` | Maintenance landing |
| `/portfolio` | `(marketing)/portfolio/page.tsx` | Portfolio index |
| `/portfolio/[slug]` | `(marketing)/portfolio/[slug]/page.tsx` | Project / case detail |
| `/privacy` | `(marketing)/privacy/page.tsx` | Privacy policy |
| `/process` | `(marketing)/process/page.tsx` | 5-step process |
| `/projects` | `(marketing)/projects/page.tsx` | Projects hub |
| `/projects/case-studies` | `(marketing)/projects/case-studies/page.tsx` | Case studies |
| `/projects/current` | `(marketing)/projects/current/page.tsx` | Active projects |
| `/projects/future` | `(marketing)/projects/future/page.tsx` | Pipeline / upcoming |
| `/projects/past` | `(marketing)/projects/past/page.tsx` | Completed projects |
| `/projects/quality-assurance` | `(marketing)/projects/quality-assurance/page.tsx` | QA checkpoints |
| `/projects/site-reports` | `(marketing)/projects/site-reports/page.tsx` | Site reporting format |
| `/resources` | `(marketing)/resources/page.tsx` | Guides & resources |
| `/services` | `(marketing)/services/page.tsx` | All 14 services |
| `/services/drawings` | `(marketing)/services/drawings/page.tsx` | Project drawings, templates, from KSh 5,000 |
| `/services/[slug]` | `(marketing)/services/[slug]/page.tsx` | Service detail |
| `/specialties` | `(marketing)/specialties/page.tsx` | Specialties index |
| `/specialties/[slug]` | `(marketing)/specialties/[slug]/page.tsx` | Specialty detail |
| `/team` | `(marketing)/team/page.tsx` | Team overview |
| `/team/[slug]` | `(marketing)/team/[slug]/page.tsx` | Lead profile |
| `/terms` | `(marketing)/terms/page.tsx` | Terms of service |
| `/testimonials` | `(marketing)/testimonials/page.tsx` | Client testimonials |
| `/thank-you` | `(marketing)/thank-you/page.tsx` | Post-submission |
| `/toolkit` | `(marketing)/toolkit/page.tsx` | Toolkit index |
| `/toolkit/[slug]` | `(marketing)/toolkit/[slug]/page.tsx` | Toolkit item |
| `/why-philgen` | `(marketing)/why-philgen/page.tsx` | Differentiation |

## Auth (`src/app/(auth)` & callback)

| Route | Purpose |
|-------|---------|
| `/login` | Email/password + Google OAuth |
| `/signup` | Client registration |
| `/forgot-password` | Password reset |
| `/logout` | Sign out |
| `/auth/callback` | OAuth callback (`safeRelativePath` validated) |

## Client portal (`src/app/portal`)

| Route | Purpose |
|-------|---------|
| `/portal` | Dashboard |
| `/portal/billing` | Invoices & payments |
| `/portal/change-email` | Email update |
| `/portal/documents` | Project documents |
| `/portal/knowledge` | Knowledge base |
| `/portal/messages` | Messaging |
| `/portal/notifications` | Alerts |
| `/portal/onboarding` | Client onboarding |
| `/portal/profile` | Profile |
| `/portal/projects` | Client projects |
| `/portal/projects/[id]` | Project detail |
| `/portal/referrals` | Referrals |
| `/portal/request-project` | New project request |
| `/portal/settings` | Settings |
| `/portal/snags` | Snag list |
| `/portal/tickets` | Support tickets |
| `/portal/tickets/[id]` | Ticket thread |

## Admin (`src/app/admin`)

| Route | Purpose |
|-------|---------|
| `/admin` | Overview |
| `/admin/analytics` | Analytics |
| `/admin/audit` | Audit log |
| `/admin/blog` | Blog list |
| `/admin/blog/calendar` | Editorial calendar |
| `/admin/blog/new` | New post |
| `/admin/canned-replies` | Canned replies |
| `/admin/canned-replies/[id]` | Edit reply |
| `/admin/clients` | Clients |
| `/admin/clients/[id]` | Client detail |
| `/admin/content` | Content blocks |
| `/admin/expenses` | Expenses |
| `/admin/invoices` | Invoices |
| `/admin/invoices/[id]/print` | Printable invoice |
| `/admin/leads` | Leads list |
| `/admin/leads/kanban` | Leads pipeline board |
| `/admin/media` | Media library |
| `/admin/notifications` | Staff notifications |
| `/admin/projects` | Projects |
| `/admin/projects/[id]/report` | Project report |
| `/admin/quotes` | Quotes |
| `/admin/redirects` | Redirect manager |
| `/admin/services` | Services CMS |
| `/admin/settings` | Site settings |
| `/admin/team` | Team CMS |
| `/admin/tickets` | Support queue |
| `/admin/tickets/[id]` | Ticket detail |
| `/admin/users` | User & role management |
| `/admin/vendors` | Vendors |

## Utility

| Route | Purpose |
|-------|---------|
| `/search` | Site search |
| `/redirected` | Typo-domain welcome interstitial |

## API endpoints (`src/app/api`)

| Endpoint | Purpose |
|----------|---------|
| `POST /api/leads` | Lead / quote submission |
| `POST /api/newsletter` | Newsletter signup |
| `POST /api/estimator` | Estimator submit |
| `GET/POST /api/testimonials` | Testimonials |
| `GET/POST /api/tickets` | Support tickets |
| `POST /api/tickets/[id]/reply` | Ticket reply |
| `POST /api/projects/[id]/messages` | Project chat message |
| `POST /api/notifications/client` | Notify client |
| `POST /api/notifications/staff` | Notify staff (rate-limited, safe href) |
| `POST /api/notifications/read` | Mark read |
| `POST /api/invoices/[id]/checkout` | Invoice checkout |
| `GET/POST /api/cron/publish-blog` | Scheduled blog publish (`CRON_SECRET`) |
| `GET/POST /api/cron/keep-alive` | Supabase keepalive (`CRON_SECRET`) |
