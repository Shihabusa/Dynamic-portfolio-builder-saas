# Vitae — Dynamic Personal Portfolio Builder

Turn a CV into a live portfolio website: sign up, claim a username, fill a
structured dashboard with a real-time preview, and go live with one click.

## Stack

- Next.js 16 (App Router) + React 19, Tailwind CSS v4, Lucide icons
- React Hook Form + Zod for every form and API payload
- PostgreSQL via Drizzle ORM (local Supabase-compatible schema)
- The Supabase-native version of the schema, storage bucket and RLS policies
  lives in `supabase/setup.sql`

## Run

```bash
npm install
npx drizzle-kit push   # creates users / sessions / portfolios
npm run dev
```

## Demo data

| What | Value |
| --- | --- |
| Live portfolio | `/alex-rivera` (Modern Dark theme) |
| Dashboard login | `demo@vitae.app` / `demo1234` |

The demo account is created automatically on server start
(`src/instrumentation.ts`) and is safe to edit — it is a regular portfolio.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/signup`, `/login` | Email + password authentication |
| `/claim-username` | One-time username claim with live availability check |
| `/dashboard` | Split-screen builder: tabbed form editor + live preview |
| `/[username]` | Public portfolio (only when `is_published = true`) |

## Behaviour notes

- **Save Draft** persists the editor without changing `is_published`.
- **Go Live / Update Live Site** saves and sets `is_published = true`; the
  public page is rendered dynamically, so every saved change appears on the
  live URL immediately. **Take offline** (menu next to Go Live) sets it back
  to `false` and the public URL shows the custom "not published" page.
- Unpublished or unknown usernames render a clean 404 page.
- **Download CV** on the public page uses browser print styles (`@media print`)
  to produce a paper-friendly version of any of the three themes.
- Uploads (profile picture, project thumbnails) are stored per user under
  `uploads/<user-id>/`, served by the `/uploads/[...path]` route, and limited
  to 5 MB images.
