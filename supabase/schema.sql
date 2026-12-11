
-- ABOYI KNOWLEDGE POINT DATABASE

-- ARTICLES TABLE
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  content text not null default '',
  category text not null default 'General Knowledge',
  language text not null default 'English'
    check (language in ('English','Hausa')),
  author text not null default 'Aboyi Knowledge Point',
  cover_image text,
  published boolean not null default false,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.articles enable row level security;

-- Remove old policies if they exist
drop policy if exists "Published articles are public"
  on public.articles;

drop policy if exists "Authenticated users can manage articles"
  on public.articles;

drop policy if exists "Admins can manage articles"
  on public.articles;

-- Anyone can read published articles
create policy "Published articles are public"
on public.articles
for select
using (published = true);

-- Only administrators can manage articles
create policy "Admins can manage articles"
on public.articles
for all
to authenticated
using (
  (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
)
with check (
  (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);


-- CONTACT MESSAGES TABLE
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

drop policy if exists "Anyone can submit contact messages"
  on public.contact_messages;

drop policy if exists "Authenticated users can read contact messages"
  on public.contact_messages;

drop policy if exists "Admins can read contact messages"
  on public.contact_messages;

-- Visitors can submit messages
create policy "Anyone can submit contact messages"
on public.contact_messages
for insert
to anon, authenticated
with check (true);

-- Only administrators can read messages
create policy "Admins can read contact messages"
on public.contact_messages
for select
to authenticated
using (
  (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
);
