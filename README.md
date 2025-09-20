# Caramel Chaos Party — Netlify + Next.js (Static) + Supabase (RSVP)

This project is **guaranteed to deploy** on Netlify as a static site with working serverless RSVP storage.

## One-time Setup
1. Create a free Supabase project → get:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE` (Settings → API → Service key)
2. In Supabase SQL editor, run:
```sql
create extension if not exists pgcrypto;
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  count integer not null default 1,
  created_at timestamptz not null default now()
);
-- RLS can be enabled; the function uses the Service Role and bypasses RLS
```
3. In **Netlify → Site Settings → Environment variables**, add:
   - `SUPABASE_URL` = your URL
   - `SUPABASE_SERVICE_ROLE` = your service role key

## Deploy
- Drag & drop this folder into Netlify, or push to a repo and connect.
- Netlify will run `next build && next export` and publish the `out` directory.
- The RSVP API lives at `/.netlify/functions/rsvp`.

## Local Dev
```bash
npm install
npm run dev
```
(Functions run only on Netlify; for local testing you can use `netlify dev` if you have the CLI.)

## Pages
- `/` — Event details, RSVP form, checklist (strike-through on check)
- `/release` — Shrinking, silly liability text
