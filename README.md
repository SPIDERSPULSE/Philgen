# Philgen Constructions

**Reliable construction, delivered.**

Engineer-led construction and engineering for Nairobi, Juja, Kiambu, and Greater Nairobi — fixed-scope quotes, weekly site proof, and two founding engineers accountable end to end.

## Live

- Production: https://philgen.vercel.app
- Typo preview host `phillgen.vercel.app` redirects to the canonical URL above

## Stack

- Next.js 15 · React 19 · TypeScript · Tailwind CSS 4
- Supabase (auth, data, storage)
- Vercel (hosting + cron)

## Local development

```bash
npm install
cp .env.example .env.local   # fill Supabase + site URL
npm run dev
```

## Deploy

Push to `master` on this repository. Vercel project `phillgen` deploys production to **philgen.vercel.app**.

## Keep-alive cron (Supabase Free pause prevention)

Free Supabase projects pause after ~7 days of low DB activity. Philgen uses two layers:

1. **Vercel Cron** — `GET /api/cron/keep-alive` daily at 03:00 UTC (`vercel.json`)
2. **Supabase pg_cron** — `philgen-keepalive` every 12 hours writing to `philgen_keepalive`

Required env (local + Vercel):

```bash
CRON_SECRET=…   # same value Vercel Cron sends as Authorization: Bearer …
```

Manual ping:

```bash
npm run cron:keep-alive
```

SQL lives in `supabase/migrations/20260303_philgen_keepalive*.sql`.

## Branches

| Branch | Purpose |
| --- | --- |
| `master` | Current Next.js application (default) |
| `archived` | Previous static HTML site (history preserved) |
| `gh-pages` | Legacy static publish branch |

## Contact

- Phone: +254798436384
- Email: info@philgenconstructions.co.ke
- Hours: Mon–Fri, 8:00 am – 9:00 pm
