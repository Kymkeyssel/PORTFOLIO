-- Called every few days by .github/workflows/supabase-keepalive.yml so the
-- free-tier project is not paused for inactivity (a paused project breaks Hermes).
create or replace function public.keepalive()
returns timestamptz
language sql
stable
as $$ select now() $$;

revoke all on function public.keepalive() from public;
grant execute on function public.keepalive() to anon;

-- Visitors' chat history includes their IP addresses: it must never be readable
-- with the public key. The Edge Function writes through its own database
-- connection, which is not affected by these rules.
alter table if exists public.chat_messages enable row level security;
revoke all on table public.chat_messages from anon, authenticated;
