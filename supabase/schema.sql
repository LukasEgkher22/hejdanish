-- Run this once in the Supabase dashboard: SQL Editor → New query → paste → Run.
-- It creates one row of progress per user. Row level security makes sure every user can only
-- read and change their own row, even though the publishable key is public in the website.

create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

-- Newer Supabase projects don't give the API roles access to new tables automatically.
-- Signed-in users get access; the policies below still limit them to their own row.
-- Visitors who are not signed in (anon) get no access at all.
grant select, insert, update, delete on public.progress to authenticated;
revoke all on public.progress from anon;

drop policy if exists "Read own progress" on public.progress;
create policy "Read own progress" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Insert own progress" on public.progress;
create policy "Insert own progress" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Update own progress" on public.progress;
create policy "Update own progress" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "Delete own progress" on public.progress;
create policy "Delete own progress" on public.progress
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Lets a signed-in user delete their own account (and, through the cascade, their progress).
create or replace function public.delete_my_account()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = (select auth.uid());
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- Daily question count for the in-app helper (Edge Function "ask"). Only the function, which uses
-- the service role key, reads and writes it: row level security is on and there are no policies,
-- so signed-in users and visitors can't see or change it.
create table if not exists public.chat_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  count integer not null default 0,
  primary key (user_id, day)
);

alter table public.chat_usage enable row level security;
revoke all on public.chat_usage from anon, authenticated;
-- This project gives new tables no access by default, so the function's service role needs its own grant.
grant select, insert, update on public.chat_usage to service_role;

-- ---------------------------------------------------------------------------------------------
-- Numbers race: usernames, friends and best times.
-- Every signed-in user can see all usernames and race times (that is the leaderboard), but only
-- change their own. Visitors who are not signed in see nothing. Deleting an account deletes its
-- profile, friends and times too (on delete cascade).

create table if not exists public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  username text not null check (username ~ '^[A-Za-z0-9_]{3,20}$'),
  created_at timestamptz not null default now()
);
-- Usernames are unique regardless of case: "Lukas" and "lukas" can't both exist.
create unique index if not exists profiles_username_lower on public.profiles (lower(username));

alter table public.profiles enable row level security;
grant select, insert, update on public.profiles to authenticated;
revoke all on public.profiles from anon;

drop policy if exists "Signed-in users see usernames" on public.profiles;
create policy "Signed-in users see usernames" on public.profiles
  for select to authenticated using (true);

drop policy if exists "Create own profile" on public.profiles;
create policy "Create own profile" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Update own profile" on public.profiles;
create policy "Update own profile" on public.profiles
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Friends are one-way, like following: adding someone needs no confirmation and only changes your
-- own list. Each user only sees and changes their own list.
create table if not exists public.friends (
  user_id uuid not null references public.profiles (user_id) on delete cascade,
  friend_id uuid not null references public.profiles (user_id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, friend_id),
  check (user_id <> friend_id)
);

alter table public.friends enable row level security;
grant select, insert, delete on public.friends to authenticated;
revoke all on public.friends from anon;

drop policy if exists "Read own friends" on public.friends;
create policy "Read own friends" on public.friends
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Add own friends" on public.friends;
create policy "Add own friends" on public.friends
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Remove own friends" on public.friends;
create policy "Remove own friends" on public.friends
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Best time per user for 10 correct numbers in the Mix race. Users can't write it directly, only
-- through submit_race_time below, which keeps the best time and refuses impossible ones.
create table if not exists public.race_scores (
  user_id uuid primary key references public.profiles (user_id) on delete cascade,
  best_ms integer not null check (best_ms between 10000 and 3600000),
  mistakes integer not null default 0 check (mistakes >= 0),
  updated_at timestamptz not null default now()
);
create index if not exists race_scores_best on public.race_scores (best_ms);

alter table public.race_scores enable row level security;
grant select on public.race_scores to authenticated;
revoke all on public.race_scores from anon;

drop policy if exists "Signed-in users see race times" on public.race_scores;
create policy "Signed-in users see race times" on public.race_scores
  for select to authenticated using (true);

create or replace function public.submit_race_time(ms integer, wrong integer)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
  best integer;
begin
  if uid is null then
    raise exception 'Not signed in';
  end if;
  if ms < 10000 or ms > 3600000 or wrong < 0 or wrong > 1000 then
    raise exception 'Invalid race time';
  end if;
  insert into public.race_scores (user_id, best_ms, mistakes)
  values (uid, ms, wrong)
  on conflict (user_id) do update
    set best_ms = excluded.best_ms, mistakes = excluded.mistakes, updated_at = now()
    where excluded.best_ms < public.race_scores.best_ms;
  select r.best_ms into best from public.race_scores r where r.user_id = uid;
  return best;
end;
$$;

revoke all on function public.submit_race_time(integer, integer) from public, anon;
grant execute on function public.submit_race_time(integer, integer) to authenticated;
