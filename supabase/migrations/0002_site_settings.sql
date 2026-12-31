-- supabase/migrations/0002_site_settings.sql
-- Runtime site settings edited from /admin/settings: the launch switch and colour overrides.
-- Run in the Supabase SQL editor after 0001. Safe to re-run.

create table if not exists public.site_settings (
  id          smallint primary key default 1 check (id = 1),  -- exactly one row
  site_open   boolean,                                         -- null = follow NEXT_PUBLIC_SITE_OPEN
  colors      jsonb not null default '{}'::jsonb,              -- { "accent": "#3d3d3d", ... }
  updated_at  timestamptz not null default now()
);

insert into public.site_settings (id) values (1) on conflict (id) do nothing;

alter table public.site_settings enable row level security;
-- Public read (the site reads it with the anon key); writes only via the service-role key.
drop policy if exists "public read site settings" on public.site_settings;
create policy "public read site settings" on public.site_settings for select using (true);
