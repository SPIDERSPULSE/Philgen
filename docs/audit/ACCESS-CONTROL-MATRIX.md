# Access control matrix

| Route / operation | Visitor | Client | Admin |
|-------------------|---------|--------|-------|
| Marketing pages | ✅ | ✅ | ✅ |
| `/login` `/signup` | ✅ | ↪️ portal/admin | ↪️ admin |
| `/portal/*` | ↪️ login | ✅ | ✅ |
| `/admin/*` | ↪️ login | ↪️ portal | ✅ |
| Impersonate client | ❌ | ❌ | ✅ |
| `POST /api/leads` | ✅* | ✅* | ✅* |
| `POST /api/newsletter` | ✅* | ✅* | ✅* |
| `POST /api/estimator` | ✅* | ✅* | ✅* |
| `POST /api/notifications/staff` | ❌ | ✅ (rate-limited) | ✅ |
| Invoice checkout API | ❌ | ❌ | ✅ staff |
| Cron APIs | secret only | — | — |

\* Rate limited; Turnstile when configured.
