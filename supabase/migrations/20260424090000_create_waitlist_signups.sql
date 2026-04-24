-- Waitlist signups for the marketing site.
-- Inserts come from the Next.js /api/waitlist route handler using the
-- service role key (bypasses RLS). Anon and authenticated have no
-- privileges — RLS is enabled with zero policies as defense-in-depth
-- in case the anon key ever gets used against this table.

create extension if not exists citext with schema extensions;

create table if not exists public.waitlist_signups (
  id          uuid primary key default gen_random_uuid(),
  email       extensions.citext not null unique,
  source      text not null default 'site',
  referrer    text,
  user_agent  text,
  ip          inet,
  created_at  timestamptz not null default now()
);

comment on table public.waitlist_signups is
  'Email signups from the marketing site waitlist form. Service-role only.';

create index if not exists waitlist_signups_created_at_idx
  on public.waitlist_signups (created_at desc);

alter table public.waitlist_signups enable row level security;

-- Explicitly revoke from anon + authenticated. Service role bypasses RLS.
revoke all on public.waitlist_signups from anon, authenticated;
