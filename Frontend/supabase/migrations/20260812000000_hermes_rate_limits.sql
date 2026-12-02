-- Shared rate-limit counters for Hermes across Edge Function instances.
create table if not exists public.hermes_rate_limits (
  ip text primary key,
  window_started_at timestamptz not null,
  request_count integer not null check (request_count >= 0)
);

alter table public.hermes_rate_limits enable row level security;

-- Access is limited to the Edge Function's service database connection.
revoke all on public.hermes_rate_limits from anon, authenticated;

create index if not exists hermes_rate_limits_window_idx
  on public.hermes_rate_limits (window_started_at);
