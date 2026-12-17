# 06 — Data Model (Supabase Tables & Fallbacks)

## Tables referenced in codebase

### Core CRM & Portal
- `philgen_profiles` — user roles (`client`, `admin`, `superadmin`)
- `philgen_projects` — client projects & status
- `philgen_project_documents` — downloadable project files
- `philgen_project_milestones` — milestones / progress
- `philgen_messages` — project messaging
- `philgen_snag_items` — snag / punch items
- `philgen_change_orders` — scope changes
- `philgen_leads` — inbound quote / site-visit leads
- `philgen_quotes` — quotes issued
- `philgen_invoices` — billing & checkout
- `philgen_expenses` — project/company expenses
- `philgen_vendors` — suppliers & trades
- `philgen_client_notes` — internal staff notes
- `philgen_referrals` — client referrals

### Support & Notifications
- `philgen_tickets` — support tickets
- `philgen_ticket_messages` — ticket replies
- `philgen_canned_replies` — staff templates
- `philgen_notifications` — client & staff notifications

### CMS & Marketing
- `philgen_blog_posts` — blog articles (`status = 'published'`)
- `philgen_testimonials` — approved client quotes (`is_approved = true`)
- `philgen_faqs` — FAQ items
- `philgen_announcements` — top announcement banner (`is_active = true`)
- `philgen_services` — service overrides
- `philgen_specialties` — specialty pages
- `philgen_locations` — city pages
- `philgen_toolkit_assets` — toolkit downloads
- `philgen_team_members` — team bio/social/title overlays (`is_published = true`)
- `philgen_media` — uploaded media registry
- `philgen_redirects` — dynamic redirects
- `philgen_site_settings` — global settings
- `philgen_estimator_config` — estimator rate overrides
- `philgen_newsletter_subscribers` — newsletter signups

### Ops & Audit
- `philgen_activity_log` — audit trail
- `philgen_keepalive` — Supabase keepalive table (+ RPC `philgen_keepalive_ping`)

## Migrations in repo (`supabase/migrations/`)

- `20260303_philgen_keepalive.sql`
- `20260303_philgen_keepalive_fn.sql`
- `20260303_philgen_keepalive_pg_cron.sql`
- `20260304_philgen_team_members.sql`

## Client-side state keys (browser)
`philgen_cookie_consent`, `philgen_exit_intent_shown`, `philgen_font_size`, `philgen_welcome_seen`, `philgen_impersonate` (cookie).
