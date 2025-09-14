-- Generic page sections table to power CMS tabs
create table if not exists public.page_sections (
  id uuid primary key default gen_random_uuid(),
  page_key text not null,                -- e.g., 'home', 'aboutcps', 'admissions'
  section_key text,                      -- optional: 'hero', 'intro', etc.
  title text,
  content jsonb not null default '{}'::jsonb, -- flexible content payload
  media_urls jsonb not null default '[]'::jsonb, -- array of public URLs
  order_index integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid default auth.uid()
);

-- keep updated_at fresh
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_page_sections_updated_at on public.page_sections;
create trigger trg_page_sections_updated_at
before update on public.page_sections
for each row execute function public.set_updated_at();
