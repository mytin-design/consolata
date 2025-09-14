-- Downloads table schema
create table if not exists public.downloads (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  url text not null,
  category text not null,
  group_title text,
  group_subtitle text,
  uploaded_date date default now(),
  expires_on date,
  is_active boolean default true,
  created_at timestamptz default now(),
  created_by uuid default auth.uid()
);

alter table public.downloads enable row level security;
