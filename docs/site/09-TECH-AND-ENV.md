# 09 — Tech Stack, Scripts & Environment

## Stack
- Next.js `15.5.29` (App Router) · React `19.1.0` · TypeScript `5`
- Tailwind CSS `4` + Bootstrap 4.4.1 / Font Awesome 5.10 / Flaticon (marketing template)
- Supabase SSR (`@supabase/ssr`, `@supabase/supabase-js`)
- Validation & forms: `zod`, `react-hook-form`
- Motion & icons: `framer-motion`, `lucide-react`

## npm scripts (`package.json`)

| Script | Purpose |
|--------|---------|
| `npm run dev` | Next dev (`--turbopack`) |
| `npm run build` | Production build |
| `npm run start` | Start built app |
| `npm run lint` | ESLint |
| `npm run cron:publish-blog` | Trigger scheduled blog publish |
| `npm run cron:keep-alive` | Trigger Supabase keepalive |

## Utility scripts (`scripts/`)
- `scripts/apply-all-migrations.mjs` — Applies `supabase/migrations/*.sql` via Supabase Management API (`SUPABASE_ACCESS_TOKEN`, `SUPABASE_PROJECT_REF`)
- `scripts/extract-philgen-tables.mjs` — Lists all `philgen_*` identifiers in `src/` and `supabase/`

## Environment variables (`.env.example`)

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side admin operations |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL |
| `CRON_SECRET` | Auth for `/api/cron/*` endpoints |
| Turnstile / Stripe / Google OAuth | Optional integrations when configured |
