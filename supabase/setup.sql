-- =====================================================================
-- Vitae · Supabase setup
-- Run this in the Supabase SQL editor. It creates the portfolios table
-- from the spec, enables Row Level Security, and configures the public
-- `avatars` storage bucket (profile pictures + project thumbnails).
--
-- Note: the local development build in this repository uses the identical
-- table shape through Drizzle ORM (see src/db/schema.ts) and enforces the
-- same access rules in the data layer (src/lib/portfolio.ts).
-- =====================================================================

-- 1. Portfolios table ---------------------------------------------------
create table if not exists public.portfolios (
  id            uuid primary key references auth.users (id) on delete cascade,
  username      text unique not null
                check (username ~ '^[a-z0-9-]{3,30}$'),
  is_published  boolean not null default false,
  theme         text not null default 'minimal'
                check (theme in ('minimal', 'modern', 'executive')),
  basic_info    jsonb not null default '{}'::jsonb,  -- full_name, title, bio, avatar_url, email, phone, location, socials
  skills        jsonb not null default '[]'::jsonb,
  experience    jsonb not null default '[]'::jsonb,
  education     jsonb not null default '[]'::jsonb,
  projects      jsonb not null default '[]'::jsonb,
  published_at  timestamptz,
  updated_at    timestamptz not null default now()
);

comment on table public.portfolios is
  'One portfolio per authenticated user. Publicly readable only when is_published is true.';

-- Fast public lookups by slug
create index if not exists portfolios_username_idx
  on public.portfolios (username);

-- Keep updated_at fresh
create or replace function public.handle_updated_at ()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists portfolios_updated_at on public.portfolios;
create trigger portfolios_updated_at
  before update on public.portfolios
  for each row execute function public.handle_updated_at ();

-- 2. Row Level Security ------------------------------------------------
alter table public.portfolios enable row level security;

-- Public read access for published portfolios only
drop policy if exists "Public read published portfolios" on public.portfolios;
create policy "Public read published portfolios"
  on public.portfolios
  for select
  using (is_published = true);

-- Full CRUD for the owner only
drop policy if exists "Owners manage their own portfolio" on public.portfolios;
create policy "Owners manage their own portfolio"
  on public.portfolios
  for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 3. Storage bucket `avatars` ------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'avatars',
  'avatars',
  true,
  5242880,
  array['image/png', 'image/jpeg', 'image/webp', 'image/gif']
)
on conflict (id) do nothing;

drop policy if exists "Public read avatars" on storage.objects;
create policy "Public read avatars"
  on storage.objects
  for select
  using (bucket_id = 'avatars');

drop policy if exists "Owners upload avatars" on storage.objects;
create policy "Owners upload avatars"
  on storage.objects
  for insert
  with check (
    bucket_id = 'avatars'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "Owners update avatars" on storage.objects;
create policy "Owners update avatars"
  on storage.objects
  for update
  using (
    bucket_id = 'avatars'
    and auth.uid()::text = (storage.foldername(name))[1]
  )
  with check (
    bucket_id = 'avatars'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "Owners delete avatars" on storage.objects;
create policy "Owners delete avatars"
  on storage.objects
  for delete
  using (
    bucket_id = 'avatars'
    and auth.uid()::text = (storage.foldername(name))[1]
  );
