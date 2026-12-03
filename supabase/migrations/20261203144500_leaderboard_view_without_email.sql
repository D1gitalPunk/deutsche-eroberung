-- Do not allow reading other users' email via profiles SELECT
drop policy if exists "profiles_select_leaderboard" on public.profiles;

create or replace view public.leaderboard_stats
with (security_invoker = false)
as
select
  id,
  display_name,
  home_region,
  banner,
  xp,
  stars,
  trophies,
  streak
from public.profiles;

revoke all on public.leaderboard_stats from public;
revoke all on public.leaderboard_stats from anon;
grant select on public.leaderboard_stats to authenticated;
