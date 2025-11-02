-- supabase/migrations/20251101_create_session_notes.sql
create table if not exists public.session_notes (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  session_date date not null,
  quick_notes text not null check (char_length(quick_notes) <= 500),
  duration_minutes int not null check (duration_minutes between 15 and 120),
  created_at timestamptz not null default now()
);

alter table public.session_notes enable row level security;

-- Demo-wide open policies (OK for assignment demos; tighten for prod)
drop policy if exists "demo read" on public.session_notes;
drop policy if exists "demo insert" on public.session_notes;
drop policy if exists "demo delete" on public.session_notes;

create policy "demo read"
  on public.session_notes for select
  to anon, authenticated
  using (true);

create policy "demo insert"
  on public.session_notes for insert
  to anon, authenticated
  with check (true);

create policy "demo delete"
  on public.session_notes for delete
  to anon, authenticated
  using (true);
