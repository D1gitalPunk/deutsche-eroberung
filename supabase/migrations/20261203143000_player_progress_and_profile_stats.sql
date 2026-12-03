-- Extend profiles for cosmetics + denormalized leaderboard stats
alter table public.profiles
  add column if not exists banner text default '#8A2F2F',
  add column if not exists home_region text,
  add column if not exists xp integer not null default 0,
  add column if not exists stars integer not null default 0,
  add column if not exists trophies integer not null default 0,
  add column if not exists streak integer not null default 0;

alter table public.profiles
  alter column updated_at set default now();

-- Full per-user progress blob (trusted-client sync v1)
create table if not exists public.player_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.player_progress enable row level security;

drop policy if exists "player_progress_select_own" on public.player_progress;
create policy "player_progress_select_own"
  on public.player_progress for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "player_progress_insert_own" on public.player_progress;
create policy "player_progress_insert_own"
  on public.player_progress for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "player_progress_update_own" on public.player_progress;
create policy "player_progress_update_own"
  on public.player_progress for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Leaderboard: authenticated users can read public profile stats (not email)
drop policy if exists "profiles_select_leaderboard" on public.profiles;
create policy "profiles_select_leaderboard"
  on public.profiles for select
  to authenticated
  using (true);

grant select, insert, update on public.player_progress to authenticated;
grant select, insert, update on public.profiles to authenticated;
