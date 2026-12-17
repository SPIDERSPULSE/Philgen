# Functionality test report

| Journey | Result | Notes |
|---------|--------|-------|
| Homepage load (prod) | Pass (prior) | Top bar, CTAs present |
| Contact intent=quote | Pass (code) | Intent copy + form source |
| Lead forms → thank-you | Pass (code) | Contact/home/service |
| Login open-redirect | Pass (code) | `safeRelativePath` |
| OAuth next preserve | Pass (code) | Google button + callback |
| Blog XSS escape | Pass (code) | `plainTextToSafeHtml` |
| Admin leads Email/Call | Pass (prior) | mailto/tel buttons |
| Portal change-order → staff notify | Pass (code) | Still works; now rate-limited |
| Full mobile matrix 320–1920 | Partial | Not fully screenshot-verified this cycle |
| Admin CRUD exhaustive | Partial | Middleware gates verified in code |

**Legend:** Pass (code) = fixed and reviewed in source; Pass (prior) = previously verified live; Partial = needs more browser time.
