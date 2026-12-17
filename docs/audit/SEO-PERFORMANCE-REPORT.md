# SEO & performance report

## SEO
| Item | Status |
|------|--------|
| `robots.ts` | Disallows `/admin`, `/portal`, `/api` |
| `sitemap.ts` | Dynamic + static; **now includes `/projects*`** |
| Canonical / metadataBase | Uses `siteConfig.url` — **fallback no longer localhost** |
| OG / Twitter | Present in root layout |
| JSON-LD LocalBusiness | Present |
| Blog article metadata | Title/description/image OK |
| Placeholder socials | Cleared (WhatsApp remains) |

## Performance
| Item | Action |
|------|--------|
| Poppins 9 weights | Reduced to 400–700 + `display: swap` |
| CDN Bootstrap/FA | Still render-blocking — next wave self-host |
| Images | Many raw `<img>`; migrate key heroes to `next/image` next |
| JS | Marketing mostly server components — good |

## Targets
LCP ≤ 2.5s · INP ≤ 200ms · CLS ≤ 0.1 — re-measure in PageSpeed after deploy.
