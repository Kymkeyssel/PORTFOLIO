-- Telegram KODA: conversation history and per-chat state.
-- Private tables: the Edge Function writes through its own DB connection.
create table if not exists public.telegram_messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  chat_id bigint not null,
  role text not null,
  content text not null
);
create index if not exists telegram_messages_chat_idx
  on public.telegram_messages (chat_id, id desc);

create table if not exists public.telegram_chats (
  chat_id bigint primary key,
  username text,
  first_name text,
  paused boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.telegram_messages enable row level security;
alter table public.telegram_chats enable row level security;
revoke all on table public.telegram_messages from anon, authenticated;
revoke all on table public.telegram_chats from anon, authenticated;
