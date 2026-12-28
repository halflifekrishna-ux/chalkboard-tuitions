-- Private portfolio (/work/private): per-lead access codes and a view log.
-- Only SHA-256 hashes of codes are stored. Both tables are reachable by the
-- service role only: RLS on, no policies. Not applied until Krishna says so.

create table if not exists public.portfolio_codes (
  id          uuid primary key default gen_random_uuid(),
  lead        text not null,                 -- lead slug, e.g. "acme-hr" (no personal data)
  code_hash   text not null unique,          -- sha256 of the normalised code
  expires_at  timestamptz not null,
  revoked_at  timestamptz,
  created_at  timestamptz not null default now()
);

create table if not exists public.portfolio_views (
  id          bigserial primary key,
  code_id     uuid not null references public.portfolio_codes(id) on delete cascade,
  course      text,                          -- course slug, null for list / unlock events
  event       text not null check (event in ('unlock','list','notice','open','denied')),
  created_at  timestamptz not null default now()
);

create index if not exists portfolio_views_code_idx on public.portfolio_views (code_id, created_at desc);

alter table public.portfolio_codes enable row level security;
alter table public.portfolio_views enable row level security;
