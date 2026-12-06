-- Public photo bucket for the content desk.
-- Run this once in the Supabase SQL editor. Signed-in editors can upload.
-- Anyone can read the photos, so the public site can show them without a deploy.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'site-media',
  'site-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set public = true,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public read site media" on storage.objects;
drop policy if exists "Authenticated upload site media" on storage.objects;
drop policy if exists "Authenticated update site media" on storage.objects;
drop policy if exists "Authenticated delete site media" on storage.objects;

create policy "Public read site media"
on storage.objects for select
using (bucket_id = 'site-media');

create policy "Authenticated upload site media"
on storage.objects for insert
to authenticated
with check (bucket_id = 'site-media');

create policy "Authenticated update site media"
on storage.objects for update
to authenticated
using (bucket_id = 'site-media')
with check (bucket_id = 'site-media');

create policy "Authenticated delete site media"
on storage.objects for delete
to authenticated
using (bucket_id = 'site-media');
