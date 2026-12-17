# 07 — Auth, Portal & Admin Mapping

## Auth flow

1. `/login` — Email/password + Google OAuth (`next` validated by `safeRelativePath`)
2. `/signup` — New client account
3. `/forgot-password` — Reset request
4. `/auth/callback` — Exchanges OAuth code → redirects safely
5. `/logout` — Clears session

## Role matrix

| Surface | Visitor | Client | Admin / Superadmin |
|---------|---------|--------|--------------------|
| Marketing (`(marketing)`) | Allow | Allow | Allow |
| `/portal/*` | Redirect `/login` | Allow | Allow |
| `/admin/*` | Redirect `/login` | Redirect `/portal` | Allow |
| Client impersonation | Deny | Deny | Allow (`philgen_impersonate`) |

## Portal scope (`src/lib/portal-scope.ts` & `portal-actor.ts`)
- `requirePortalScope()` resolves authenticated user (or impersonated client for admins) and redirects unauthenticated visitors to `/login`.

## Admin modules (`/admin/*`)
- **Sales / CRM:** Leads, Leads Kanban, Clients, Quotes, Invoices (+ print), Expenses, Vendors
- **Delivery:** Projects, Project Reports, Tickets, Canned Replies
- **CMS:** Blog (+ calendar, new), Content, Services, Team, Media, Redirects, Settings
- **Governance:** Users, Analytics, Audit, Notifications
