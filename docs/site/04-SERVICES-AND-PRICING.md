# 04 — Services & Indicative Pricing (`src/lib/site.ts`)

All 14 services render at `/services` and `/services/[slug]`. Project drawings also have a dedicated converting page at `/services/drawings`.

| # | Slug | Title | Model | From (KES) | Indicative note |
|---|------|-------|-------|------------|-----------------|
| 01 | `consultation` | Construction Consultation | Fixed fee | 15,000 | From KES 15,000 / session · Written brief from 35,000 |
| 02 | `supervision` | Site Supervision | Daily / weekly | 8,000 | From KES 8,000 / day · Weekly from 35,000 |
| 03 | `project-management` | Project Management | % or retainer | 120,000 | From KES 120,000 / month · or 3–6% of value |
| 04 | `construction` | Construction & Renovation | Per scope / BOQ | 4,500 | Indicative from KES 4,500 / sqft |
| 05 | `design` | Architectural & Structural Design | Fixed package | 80,000 | From KES 80,000 residential concept packs |
| 05b | `drawings` | Project Drawings | Fixed drawing pack | 5,000 | From KSh 5,000 starter pack |
| 06 | `finishing` | Interior & Exterior Finishing | Package / rate | 2,500 | From KES 2,500 / sqft band |
| 07 | `civil` | Civil & Structural Engineering | Scoped fee | 100,000 | From KES 100,000 depending on complexity |
| 08 | `landscaping` | Landscaping & Outdoor Development | Package | 150,000 | From KES 150,000 modest compound upgrades |
| 09 | `mep` | Electrical & Mechanical Installations | Supervision / pkg | 45,000 | Supervision from KES 45,000 / week |
| 10 | `maintenance` | Building & Site Maintenance | Call-out / retainer | 12,000 | From KES 12,000 / call-out |
| 11 | `drainage` | Water & Drainage Systems | Per system / run | 85,000 | From KES 85,000 depending on run |
| 12 | `roads` | Road & Pavement Works | Per sqm / pkg | 3,500 | Indicative from KES 3,500 / sqm |
| 13 | `steel` | Steel Fabrication | Per piece / ton | 45,000 | From KES 45,000 modest gate/frame |

## Core services (`isCore: true`)
`consultation`, `supervision`, `project-management`

## Legacy slug redirects (`src/lib/service-urls.ts`)

| Old slug | Redirects to |
|----------|--------------|
| `site-supervision` | `supervision` |
| `construction-renovation` | `construction` |
| `architectural-structural-design` | `design` |
| `interior-exterior-finishing` | `finishing` |
| `civil-structural-engineering` | `civil` |
| `landscaping-outdoor` | `landscaping` |
| `electrical-mechanical` | `mep` |
| `water-drainage` | `drainage` |
| `road-pavement` | `roads` |
| `steel-fabrication` | `steel` |
