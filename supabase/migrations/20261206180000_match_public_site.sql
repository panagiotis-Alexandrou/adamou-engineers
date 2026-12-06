-- Bring the existing Adamou project in line with the public site.
-- Run this once in the Supabase SQL editor. The first migration is already applied,
-- and its seed does not update rows that already exist.

alter table public.projects add column if not exists slug text;
alter table public.projects add column if not exists home_title text;
alter table public.projects add column if not exists category text;
alter table public.projects add column if not exists section text;
alter table public.projects add column if not exists images text;

create unique index if not exists projects_slug_key
  on public.projects (slug)
  where slug is not null and slug <> '';

create table if not exists public.hero_slides (
  id uuid primary key default gen_random_uuid(),
  kicker text,
  title text not null,
  subtitle text,
  body text,
  image_url text,
  href text,
  cta text,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  group_key text not null,
  group_title text,
  label text,
  image_url text,
  note text,
  note_el text,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists set_hero_slides_updated_at on public.hero_slides;
drop trigger if exists set_gallery_items_updated_at on public.gallery_items;
create trigger set_hero_slides_updated_at before update on public.hero_slides for each row execute function public.set_updated_at();
create trigger set_gallery_items_updated_at before update on public.gallery_items for each row execute function public.set_updated_at();

alter table public.hero_slides enable row level security;
alter table public.gallery_items enable row level security;

drop policy if exists "Public read hero_slides" on public.hero_slides;
drop policy if exists "Authenticated manage hero_slides" on public.hero_slides;
drop policy if exists "Public read gallery_items" on public.gallery_items;
drop policy if exists "Authenticated manage gallery_items" on public.gallery_items;

create policy "Public read hero_slides" on public.hero_slides for select using (true);
create policy "Authenticated manage hero_slides" on public.hero_slides for all to authenticated using (true) with check (true);
create policy "Public read gallery_items" on public.gallery_items for select using (true);
create policy "Authenticated manage gallery_items" on public.gallery_items for all to authenticated using (true) with check (true);

grant select on public.hero_slides, public.gallery_items to anon, authenticated;
grant insert, update, delete on public.hero_slides, public.gallery_items to authenticated;

update public.content_settings
set value = to_jsonb('Adamou Engineers'::text)
where key = 'companyName' and value = to_jsonb('G. Adamou Engineers'::text);

update public.content_settings
set value = to_jsonb('Refrigeration & Mechanical Installations'::text)
where key = 'discipline' and value = to_jsonb('Ψύξη'::text);

update public.content_settings
set value = to_jsonb(''::text)
where key = 'yearsSuffix' and value = to_jsonb('+'::text);

update public.content_settings
set value = to_jsonb(''::text)
where key = 'unitsValue' and value = to_jsonb('5000'::text);

update public.content_settings
set value = to_jsonb(''::text)
where key = 'unitsSuffix' and value = to_jsonb('+'::text);

delete from public.projects
where title in (
  'Χώροι σούπερ μάρκετ',
  'Κουζίνες και αποθήκες ξενοδοχείων',
  'Γραμμές εστιατορίων',
  'Αρτοποιεία',
  'Χώροι παραγωγής',
  'Ψυχρή αποθήκευση'
);

insert into public.projects (
  slug, title, home_title, category, section, sector,
  summary, description, image_url, images, is_featured, display_order
)
select * from (values
  (
    'chilled-room',
    'Chilled Room',
    'Cold Room',
    'Cold Rooms',
    'Cold Rooms',
    'Cold Rooms',
    'Θάλαμος συντήρησης, σχεδιασμένος γύρω από το προϊόν και την καθημερινή λειτουργία.',
    'Ο θάλαμος κρατά σταθερή θερμοκρασία για ευπαθή προϊόντα, με ομοιόμορφη κυκλοφορία αέρα.',
    '/media/cold-room-doors.jpeg',
    E'/media/cold-room-doors.jpeg | Cold room doors\n/media/cold-room-door.jpeg | Cold room door\n/media/cold-room-controller.jpeg | Cold room controller\n/media/cold-room-door-narrow.jpeg | Cold room door',
    true,
    1
  ),
  (
    'freezer-room',
    'Freezer Room',
    '',
    'Cold Rooms',
    'Cold Rooms',
    'Cold Rooms',
    'Θάλαμος κατάψυξης για απαιτητικές συνθήκες χαμηλής θερμοκρασίας.',
    'Η κατάψυξη χρειάζεται ενισχυμένη θερμομόνωση, κατάλληλο εξοπλισμό και αξιόπιστη απόψυξη.',
    '/media/cold-room-panels.jpeg',
    E'/media/cold-room-panels.jpeg | Cold room panels',
    true,
    2
  ),
  (
    'supermarket',
    'Supermarket Installation',
    'Commercial Refrigeration',
    'Commercial Refrigeration',
    'Commercial Refrigeration',
    'Commercial Refrigeration',
    'Εμπορική ψύξη για υπεραγορά, με προστασία προϊόντος και προσοχή στην κατανάλωση.',
    'Ψυγεία προβολής, βιτρίνες και καταψύκτες σε χώρο που δουλεύει καθημερινά.',
    '/media/display-drinks.jpeg',
    E'/media/display-drinks.jpeg | Drinks display\n/media/display-butcher.jpeg | Butcher display\n/media/display-aisle.jpeg | Refrigerated aisle\n/media/display-cabinets.jpeg | Display cabinets\n/media/display-ice-cream.jpeg | Ice cream freezer',
    true,
    3
  ),
  (
    'bakery',
    'Bakery Installation',
    '',
    'Commercial Refrigeration',
    'Commercial Refrigeration',
    'Commercial Refrigeration',
    'Ψύξη για αρτοποιείο ή ζαχαροπλαστείο, προσαρμοσμένη στο προϊόν και στο ωράριο.',
    'Η εγκατάσταση ακολουθεί τον τρόπο που το κατάστημα παράγει και πουλάει.',
    '/media/display-cakes.jpeg',
    E'/media/display-cakes.jpeg | Cake display',
    false,
    4
  ),
  (
    'air-conditioning',
    'Air Conditioning',
    '',
    'Mechanical Installations',
    'Mechanical Installations',
    'Mechanical Installations',
    'Κλιματισμός σχεδιασμένος για τον χώρο και την εποχή.',
    'Το σύστημα επιλέγεται για τις θερμικές απαιτήσεις και την αρχιτεκτονική του κτιρίου.',
    '/media/condensers-wall.jpeg',
    E'/media/condensers-wall.jpeg | Outdoor condensers\n/media/rooftop-units.jpeg | Rooftop units\n/media/ceiling-ducts.jpeg | Ceiling ducts',
    false,
    5
  ),
  (
    'heating',
    'Heating Installation',
    '',
    'Mechanical Installations',
    'Mechanical Installations',
    'Mechanical Installations',
    'Θέρμανση με έμφαση στην άνεση και στην κατανάλωση.',
    'Αντλία θερμότητας, ενδοδαπέδια ή θερμαντικά σώματα, ανάλογα με το κτίριο.',
    '/media/underfloor-heating.jpeg',
    E'/media/underfloor-heating.jpeg | Underfloor heating\n/media/heat-pumps-wall.jpeg | Heat pumps\n/media/heat-pumps-corner.jpeg | Heat pumps\n/media/rooftop-heat-pump.jpeg | Rooftop heat pump',
    false,
    6
  )
) as seed(
  slug, title, home_title, category, section, sector,
  summary, description, image_url, images, is_featured, display_order
)
where not exists (select 1 from public.projects where public.projects.slug = seed.slug);

insert into public.hero_slides (kicker, title, subtitle, body, image_url, href, cta, display_order)
select * from (values
  ('35 Years of Experience', 'Built on Experience. Driven by Innovation.', 'Refrigeration & Mechanical Installations', 'Σύγχρονες εγκαταστάσεις, σχεδιασμένες για να αποδίδουν και κατασκευασμένες για να διαρκούν.', '/media/rooftop-units.jpeg', '/refrigeration', 'Explore Our Services', 1),
  ('Refrigeration', 'Every Degree Matters.', 'Cold rooms and commercial refrigeration', 'Σχεδιάζουμε και κατασκευάζουμε ψυκτικές εγκαταστάσεις για σταθερή θερμοκρασία και απρόσκοπτη λειτουργία.', '/media/cold-room-doors.jpeg', '/refrigeration', 'Explore Refrigeration', 2),
  ('Commercial Refrigeration', 'Preserving Quality. Supporting Your Business.', 'Supermarkets, bakeries, and retail', 'Ψυγεία προβολής, βιτρίνες συντήρησης και καταψύκτες, με προσοχή στον χώρο και στην κατανάλωση.', '/media/display-drinks.jpeg', '/refrigeration/commercial', 'Explore Commercial Refrigeration', 3),
  ('Mechanical Installations', 'Engineering Comfort. Creating Efficiency.', 'Air conditioning and heating', 'Ολοκληρωμένες μηχανολογικές εγκαταστάσεις για κατοικίες και επαγγελματικούς χώρους.', '/media/underfloor-heating.jpeg', '/mechanical', 'Explore Mechanical Installations', 4),
  ('24/7', 'Because Your Business Cannot Wait.', 'Service and maintenance', 'Συνεχής τεχνική υποστήριξη, 365 ημέρες τον χρόνο.', '/media/ceiling-ducts.jpeg', '/service', 'Service & Maintenance', 5)
) as seed(kicker, title, subtitle, body, image_url, href, cta, display_order)
where not exists (select 1 from public.hero_slides);

insert into public.gallery_items (group_key, group_title, label, image_url, note, note_el, display_order)
select * from (values
  ('refrigeration', 'Refrigeration', 'Cold room doors', '/media/cold-room-doors.jpeg', '', '', 1),
  ('refrigeration', 'Refrigeration', 'Cold room controller', '/media/cold-room-controller.jpeg', '', '', 2),
  ('refrigeration', 'Refrigeration', 'Cold room panels', '/media/cold-room-panels.jpeg', '', '', 3),
  ('refrigeration', 'Refrigeration', 'Drinks display', '/media/display-drinks.jpeg', '', '', 4),
  ('refrigeration', 'Refrigeration', 'Butcher display', '/media/display-butcher.jpeg', '', '', 5),
  ('refrigeration', 'Refrigeration', 'Refrigerated aisle', '/media/display-aisle.jpeg', '', '', 6),
  ('refrigeration', 'Refrigeration', 'Display cabinets', '/media/display-cabinets.jpeg', '', '', 7),
  ('refrigeration', 'Refrigeration', 'Ice cream freezer', '/media/display-ice-cream.jpeg', '', '', 8),
  ('refrigeration', 'Refrigeration', 'Cake display', '/media/display-cakes.jpeg', '', '', 9),
  ('mechanical', 'Mechanical Installations', 'Outdoor condensers', '/media/condensers-wall.jpeg', 'Numerous individual building projects.', 'Πολλά μεμονωμένα κτιριακά έργα.', 10),
  ('mechanical', 'Mechanical Installations', 'Ceiling ducts', '/media/ceiling-ducts.jpeg', '', '', 11),
  ('mechanical', 'Mechanical Installations', 'Rooftop units', '/media/rooftop-units.jpeg', '', '', 12),
  ('mechanical', 'Mechanical Installations', 'Underfloor heating', '/media/underfloor-heating.jpeg', '', '', 13),
  ('mechanical', 'Mechanical Installations', 'Heat pumps', '/media/heat-pumps-wall.jpeg', '', '', 14),
  ('mechanical', 'Mechanical Installations', 'Rooftop heat pump', '/media/rooftop-heat-pump.jpeg', '', '', 15),
  ('mechanical', 'Mechanical Installations', 'House by the sea', '/media/villa-sea.jpeg', '', '', 16),
  ('mechanical', 'Mechanical Installations', 'Houses on a hillside', '/media/villas-hill.jpeg', '', '', 17),
  ('mechanical', 'Mechanical Installations', 'House and garden', '/media/villa-garden.jpeg', '', '', 18),
  ('mechanical', 'Mechanical Installations', 'Apartment building', '/media/apartment-block.jpeg', '', '', 19),
  ('mechanical', 'Mechanical Installations', 'Office building', '/media/office-building.jpeg', '', '', 20),
  ('mechanical', 'Mechanical Installations', 'City center building', '/media/city-center.jpeg', '', '', 21)
) as seed(group_key, group_title, label, image_url, note, note_el, display_order)
where not exists (select 1 from public.gallery_items);
