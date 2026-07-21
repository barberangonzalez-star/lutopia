create table if not exists businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  color text not null default '#6366f1',
  created_at timestamptz not null default now()
);

-- RLS habilitado sin políticas: bloquea el acceso público (anon).
-- Lutopia accede a esta tabla únicamente desde el servidor con la service_role key.
alter table businesses enable row level security;

insert into businesses (name, slug, color) values
  ('Gabriel Barberan', 'gabriel-barberan', '#6366f1'),
  ('Butter Love', 'butter-love', '#f59e0b'),
  ('Konetcard', 'konetcard', '#10b981'),
  ('OdontoFind', 'odontofind', '#0ea5e9'),
  ('Lectory / Librería San Pablo', 'lectory-libreria-san-pablo', '#a855f7')
on conflict (slug) do nothing;
