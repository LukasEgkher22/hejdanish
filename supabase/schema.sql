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
