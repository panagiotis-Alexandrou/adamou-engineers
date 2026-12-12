-- Add the December job photos to a project that already has the public-site seed.

update public.projects
set images = coalesce(images, '') || E'\n/media/heat-pumps-roof.jpeg | Rooftop heat pumps\n/media/heat-pump-sea.jpeg | Heat pump by the sea'
where slug = 'heating'
  and coalesce(images, '') not like '%heat-pumps-roof.jpeg%';

insert into public.gallery_items (group_key, group_title, label, image_url, note, note_el, display_order)
select * from (values
  ('mechanical', 'Mechanical Installations', 'Rooftop heat pumps', '/media/heat-pumps-roof.jpeg', '', '', 22),
  ('mechanical', 'Mechanical Installations', 'Heat pump by the sea', '/media/heat-pump-sea.jpeg', '', '', 23),
  ('mechanical', 'Mechanical Installations', 'Townhouses by the sea', '/media/townhouses-sea.jpeg', '', '', 24),
  ('mechanical', 'Mechanical Installations', 'Townhouses and a pool', '/media/townhouses-pool.jpeg', '', '', 25),
  ('mechanical', 'Mechanical Installations', 'Townhouses along a street', '/media/townhouses-street.jpeg', '', '', 26)
) as seed(group_key, group_title, label, image_url, note, note_el, display_order)
where not exists (
  select 1 from public.gallery_items where public.gallery_items.image_url = seed.image_url
);
