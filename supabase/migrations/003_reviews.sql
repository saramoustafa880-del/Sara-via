-- SARA VIA traveler reviews (Testnet)
-- Apply after the earlier migrations, in the Supabase SQL editor.
-- Reviews are hidden until the owner approves them (status = 'approved').
-- Never store secrets, wallet seeds or passwords here.

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  pi_uid text not null,
  pi_username text not null default '',
  rating smallint not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 10 and 500),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  moderated_at timestamptz
);

create index if not exists reviews_status_created_idx on public.reviews (status, created_at desc);
create index if not exists reviews_uid_created_idx on public.reviews (pi_uid, created_at desc);

-- Only the server (service role key) reads and writes this table.
alter table public.reviews enable row level security;

-- The server connects as the service_role role, which needs table grants.
grant select, insert, update on public.reviews to service_role;
