-- TaskFlow database schema (Supabase PostgreSQL)
-- Run this whole file in the Supabase SQL Editor. It is safe to run again:
-- existing tasks are kept. It does not alter the columns of an existing table.

begin;

create table if not exists public.tasks (
  id          uuid        primary key default gen_random_uuid(),
  title       text        not null,
  description text        not null,
  priority    text        not null,
  due_date    date        not null,
  status      text        not null default 'Pending',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),

  -- '\S' means "contains at least one character that is not whitespace".
  constraint tasks_title_not_blank       check (title ~ '\S'),
  constraint tasks_description_not_blank check (description ~ '\S'),
  constraint tasks_priority_valid        check (priority in ('Low', 'Medium', 'High')),
  constraint tasks_status_valid          check (status in ('Pending', 'Done'))
);

-- Set updated_at automatically every time a row is updated.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace trigger tasks_set_updated_at
before update on public.tasks
for each row
execute function public.set_updated_at();

-- Security: Row Level Security is on and there are deliberately no policies,
-- so the public (anon) and signed-in (authenticated) roles cannot use the table.
alter table public.tasks enable row level security;
revoke all on table public.tasks from anon, authenticated;

-- Only the Express server's secret key (service_role) may access tasks.
grant select, insert, update, delete on table public.tasks to service_role;

commit;
