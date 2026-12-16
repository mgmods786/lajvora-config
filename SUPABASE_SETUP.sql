-- Run once in Supabase SQL Editor (watanflix project)
create table if not exists public.lajvora_users(email text primary key, name text, last_seen timestamptz default now(), watching_channel text);
alter table public.lajvora_users add column if not exists watching_channel text;
create table if not exists public.lajvora_favorites(email text, channel_url text, primary key(email,channel_url));
create table if not exists public.lajvora_config(id text primary key, config jsonb, updated_at timestamptz default now());
alter table public.lajvora_users enable row level security;
alter table public.lajvora_favorites enable row level security;
alter table public.lajvora_config enable row level security;
create policy "lajvora users all" on public.lajvora_users for all using(true) with check(true);
create policy "lajvora fav all" on public.lajvora_favorites for all using(true) with check(true);
create policy "lajvora config read" on public.lajvora_config for select using(true);
create policy "lajvora config admin" on public.lajvora_config for all using(auth.jwt()->>'email'='craxpro313@gmail.com') with check(auth.jwt()->>'email'='craxpro313@gmail.com');
