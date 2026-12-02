-- Sauvegarde des conversations du chat HERMES.
-- La Edge Function crée automatiquement cette table si elle n'existe pas.
create table if not exists public.chat_messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  ip text,
  lang text,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null
);

create index if not exists chat_messages_created_at_idx
  on public.chat_messages (created_at desc);
