-- Run once in the Supabase SQL editor. Each signed-in account owns only its records.
create table if not exists public.planner_records (
  user_id uuid not null references auth.users(id) on delete cascade,
  record_key text not null check (
    record_key = 'settings' or record_key ~ '^day:[0-9]{4}-[0-9]{2}-[0-9]{2}$'
  ),
  data jsonb not null,
  revision bigint not null default 1 check (revision > 0),
  primary key (user_id, record_key)
);

alter table public.planner_records enable row level security;
revoke all on public.planner_records from anon;
grant select, insert, update on public.planner_records to authenticated;

create policy "Read own planner" on public.planner_records
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Insert own planner" on public.planner_records
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Update own planner" on public.planner_records
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
