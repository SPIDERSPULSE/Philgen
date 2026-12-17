# 03 — Content & Navigation Mapping

## Primary navigation (`src/lib/nav.ts`)

| Top item | Children |
|----------|----------|
| Home (`/`) | — |
| Services | `/services`, `/services/consultation`, `/services/supervision`, `/services/project-management`, `/services/construction`, `/estimator`, `/process` |
| Projects | `/projects`, `/projects/case-studies`, `/projects/current`, `/projects/past`, `/projects/future`, `/projects/site-reports`, `/projects/quality-assurance` |
| Company | `/about`, `/team`, `/why-philgen`, `/locations`, `/contact` |
| Insights | `/blog`, `/faq`, `/resources`, `/testimonials` |

## Homepage sections (`src/app/(marketing)/page.tsx`)

1. **HeroCarousel** (`heroSlides` in `site.ts` + `homeAvailability` in `home-content.ts`)  
   - 3 slides · CTAs: Build With Us (`/contact`), View Our Work (`/projects`)  
   - Trust points: Engineer-led delivery · 13+ projects · Weekly site proof · Clear fixed-scope quotes  
2. **Trust marquee** (`homeTrustMarquee`)  
3. **3-column feature strip** (Construction & Renovation · Architectural & Structural Design · Interior & Exterior Finishing)  
4. **01 Who we are** (Welcome panel + stats: 13+ delivered, 9+ clients, 24h reply)  
5. **Audience paths** (`homeAudiencePaths`: `/for-homeowners`, `/for-businesses`, `/for-developers`)  
6. **FactCounters** (47 Specialists · 9 Happy Clients · 13 Completed · 2 Active)  
7. **03 What we build** (`homeBuildPillars` + `homeEngagementExtras`)  
8. **Simple process** (4 steps: Consultation → Design & pre-construction → Build & supervise → Handover & support)  
9. **05 Selected projects** (`homeSelectedProjects`)  
10. **Transformations** (`homeTransformations`)  
11. **Capacity CTA band** (`homeCapacity`)  
12. **4 Pillars** (Scope locked early · Weekly site proof · Engineer oversight · Long-term trust)  
13. **Mission / Vision / Values + Founder quote** (`siteConfig` + `teamMembers[0]`)  
14. **Full service catalog carousel** (`showcaseServices` — all 13 services)  
15. **Founding engineers** (`teamMembers` from `getTeamMembersView()`)  
16. **FaqAccordion** (`faqs` in `site.ts`)  
17. **Testimonials** (`philgen_testimonials` DB → fallback 4 quotes)  
18. **Latest Blog** (`philgen_blog_posts` DB → fallback 3 cards)  
19. **Closing lead form** (`HomeLeadForm`)  

## Specialties (`fallbackSpecialties`)

- `residential-renovation` — Residential Renovation  
- `commercial-fit-out` — Commercial Fit-Out  
- `remote-supervision` — Remote Property Supervision  
- `pre-purchase-assessment` — Pre-Purchase Construction Assessment  

## Toolkit (`fallbackToolkit`)

- `planning-checklist` — Construction Project Planning Checklist  
- `contractor-vetting` — Contractor Vetting Questionnaire  
- `budget-template` — Budget Estimator Template  
- `site-safety-checklist` — Site Safety Checklist  

## Estimator defaults (`fallbackEstimatorRates`)

| Project type | Base KES / sqft |
|--------------|-----------------|
| `residential` | 4,500 |
| `renovation` | 3,200 |
| `commercial` | 6,000 |
| `supervision` | 800 |
