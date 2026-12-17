# Responsive & UI report

## Known good
- Desktop chrome: yellow top bar + navy nav; top bar hides on scroll
- Mobile: bottom nav (Home / Quote / Call / WhatsApp); top bar hidden `<lg`
- Float stacks: Call + Quote (left), WhatsApp + back-to-top (right)

## Open defects
| Breakpoint risk | Notes | Status |
|-----------------|-------|--------|
| Card height uneven in project/service grids | Needs visual pass | Open |
| Float + bottom nav overlap on small phones | Padding exists; verify 320px | Open |
| Admin tables | Horizontal scroll likely | Open |
| Welcome overlay | Auto-dismiss 3s — conversion tradeoff | Accepted |

## Card system guidance
Keep purpose-specific variants (project / FAQ / audience) but share: 16–24px padding, navy text, yellow accent, no stacked shadows, consistent image 16:10 or 4:3 containers.
