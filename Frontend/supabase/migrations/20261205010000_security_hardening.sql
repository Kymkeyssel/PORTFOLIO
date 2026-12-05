-- Generic persistent rate limiter (global caps + contact form), private table.
create table if not exists public.rate_limits (
  key text primary key,
  window_started_at timestamptz not null default now(),
  request_count integer not null default 0
);
alter table public.rate_limits enable row level security;
revoke all on table public.rate_limits from anon, authenticated;

-- Telegram: alert throttling
alter table public.telegram_chats add column if not exists last_alert_at timestamptz;

-- One-off cleanup of old visitor data (30-day retention)
delete from public.chat_messages where created_at < now() - interval '30 days';
