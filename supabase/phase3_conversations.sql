create table if not exists conversations (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  channel text not null check (channel in ('whatsapp', 'instagram')),
  contact_name text,
  contact_handle text not null,
  status text not null default 'ai_active' check (status in ('ai_active', 'needs_human', 'closed')),
  last_message_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists conversations_business_id_idx on conversations (business_id);
create index if not exists conversations_status_idx on conversations (status);
create index if not exists conversations_last_message_at_idx on conversations (last_message_at desc);

alter table conversations enable row level security;

create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references conversations(id) on delete cascade,
  sender text not null check (sender in ('lead', 'ai', 'gabriel')),
  content text not null,
  created_at timestamptz not null default now()
);

create index if not exists messages_conversation_id_created_at_idx on messages (conversation_id, created_at);

alter table messages enable row level security;

-- Ambas tablas quedan con RLS activado y sin políticas públicas, igual que
-- businesses: solo el servidor de Lutopia accede, usando la secret key.
