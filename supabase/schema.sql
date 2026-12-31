-- 1. Tabel untuk menyimpan data JSON CV utama
create table if not exists public.cv_profiles (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Aktifkan RLS
alter table public.cv_profiles enable row level security;

-- Policy: Semua pengunjung bisa membaca data CV
drop policy if exists "Public can read cv_profiles" on public.cv_profiles;
create policy "Public can read cv_profiles"
on public.cv_profiles
for select
using (true);

-- Policy: Izinkan insert & update dari portal admin (anon)
drop policy if exists "Portal can insert cv_profiles" on public.cv_profiles;
create policy "Portal can insert cv_profiles"
on public.cv_profiles
for insert
with check (id = 'main');

drop policy if exists "Portal can update cv_profiles" on public.cv_profiles;
create policy "Portal can update cv_profiles"
on public.cv_profiles
for update
using (id = 'main')
with check (id = 'main');

-- 2. Storage Bucket untuk upload CV PDF & Gambar
insert into storage.buckets (id, name, public)
values ('cv-assets', 'cv-assets', true)
on conflict (id) do nothing;

-- Policy Storage: Semua orang bisa melihat file di cv-assets
drop policy if exists "Public can read cv-assets" on storage.objects;
create policy "Public can read cv-assets"
on storage.objects
for select
using (bucket_id = 'cv-assets');

-- Policy Storage: Izinkan upload & update file di cv-assets
drop policy if exists "Portal can upload cv-assets" on storage.objects;
create policy "Portal can upload cv-assets"
on storage.objects
for insert
with check (bucket_id = 'cv-assets');

drop policy if exists "Portal can update cv-assets" on storage.objects;
create policy "Portal can update cv-assets"
on storage.objects
for update
using (bucket_id = 'cv-assets')
with check (bucket_id = 'cv-assets');
