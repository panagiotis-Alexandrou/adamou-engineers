-- G. Adamou Engineers content desk.
-- Run this once in the Supabase SQL editor, or with the Supabase CLI.

create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.content_settings (
  key text primary key,
  value jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  summary text,
  description text,
  category text,
  accent text default 'cold',
  is_featured boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  sector text,
  summary text,
  description text,
  year text,
  image_url text,
  is_featured boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  author text,
  role text,
  sector text,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.brands (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sector text,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.careers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  location text,
  employment_type text,
  summary text,
  description text,
  is_open boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.chapters (
  id uuid primary key default gen_random_uuid(),
  kicker text,
  title text not null,
  body text,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists set_content_settings_updated_at on public.content_settings;
drop trigger if exists set_services_updated_at on public.services;
drop trigger if exists set_projects_updated_at on public.projects;
drop trigger if exists set_testimonials_updated_at on public.testimonials;
drop trigger if exists set_brands_updated_at on public.brands;
drop trigger if exists set_careers_updated_at on public.careers;
drop trigger if exists set_chapters_updated_at on public.chapters;

create trigger set_content_settings_updated_at before update on public.content_settings for each row execute function public.set_updated_at();
create trigger set_services_updated_at before update on public.services for each row execute function public.set_updated_at();
create trigger set_projects_updated_at before update on public.projects for each row execute function public.set_updated_at();
create trigger set_testimonials_updated_at before update on public.testimonials for each row execute function public.set_updated_at();
create trigger set_brands_updated_at before update on public.brands for each row execute function public.set_updated_at();
create trigger set_careers_updated_at before update on public.careers for each row execute function public.set_updated_at();
create trigger set_chapters_updated_at before update on public.chapters for each row execute function public.set_updated_at();

alter table public.content_settings enable row level security;
alter table public.services enable row level security;
alter table public.projects enable row level security;
alter table public.testimonials enable row level security;
alter table public.brands enable row level security;
alter table public.careers enable row level security;
alter table public.chapters enable row level security;

drop policy if exists "Public read content_settings" on public.content_settings;
drop policy if exists "Authenticated manage content_settings" on public.content_settings;
drop policy if exists "Public read services" on public.services;
drop policy if exists "Authenticated manage services" on public.services;
drop policy if exists "Public read projects" on public.projects;
drop policy if exists "Authenticated manage projects" on public.projects;
drop policy if exists "Public read testimonials" on public.testimonials;
drop policy if exists "Authenticated manage testimonials" on public.testimonials;
drop policy if exists "Public read brands" on public.brands;
drop policy if exists "Authenticated manage brands" on public.brands;
drop policy if exists "Public read careers" on public.careers;
drop policy if exists "Authenticated manage careers" on public.careers;
drop policy if exists "Public read chapters" on public.chapters;
drop policy if exists "Authenticated manage chapters" on public.chapters;

create policy "Public read content_settings" on public.content_settings for select using (true);
create policy "Authenticated manage content_settings" on public.content_settings for all to authenticated using (true) with check (true);
create policy "Public read services" on public.services for select using (true);
create policy "Authenticated manage services" on public.services for all to authenticated using (true) with check (true);
create policy "Public read projects" on public.projects for select using (true);
create policy "Authenticated manage projects" on public.projects for all to authenticated using (true) with check (true);
create policy "Public read testimonials" on public.testimonials for select using (true);
create policy "Authenticated manage testimonials" on public.testimonials for all to authenticated using (true) with check (true);
create policy "Public read brands" on public.brands for select using (true);
create policy "Authenticated manage brands" on public.brands for all to authenticated using (true) with check (true);
create policy "Public read careers" on public.careers for select using (true);
create policy "Authenticated manage careers" on public.careers for all to authenticated using (true) with check (true);
create policy "Public read chapters" on public.chapters for select using (true);
create policy "Authenticated manage chapters" on public.chapters for all to authenticated using (true) with check (true);

grant select on public.content_settings, public.services, public.projects, public.testimonials, public.brands, public.careers, public.chapters to anon, authenticated;
grant insert, update, delete on public.content_settings, public.services, public.projects, public.testimonials, public.brands, public.careers, public.chapters to authenticated;

insert into public.content_settings (key, value) values
  ('companyName', to_jsonb('G. Adamou Engineers'::text)),
  ('discipline', to_jsonb('Refrigeration'::text)),
  ('phone', to_jsonb(''::text)),
  ('email', to_jsonb(''::text)),
  ('address', to_jsonb('Cyprus'::text)),
  ('mapUrl', to_jsonb(''::text)),
  ('hours', to_jsonb('Service line, 24 hours'::text)),
  ('emergencyNote', to_jsonb('For a live temperature fault, call the service line.'::text)),
  ('facebook', to_jsonb(''::text)),
  ('instagram', to_jsonb(''::text)),
  ('linkedin', to_jsonb(''::text)),
  ('whatsappUrl', to_jsonb(''::text)),
  ('formspreeId', to_jsonb(''::text)),
  ('heroEyebrow', to_jsonb('Refrigeration · Cyprus'::text)),
  ('heroTitle', to_jsonb('Built to hold'::text)),
  ('heroAccent', to_jsonb('the temperature.'::text)),
  ('heroIntro', to_jsonb('Commercial and industrial refrigeration for rooms that cannot drift. G. Adamou Engineers has spent more than 35 years installing and looking after the plant behind supermarkets, hotels, restaurants, and bakeries.'::text)),
  ('heroNote', to_jsonb('Service. Straightforward installation. Energy kept in check.'::text)),
  ('brandsTitle', to_jsonb('Where the work sits'::text)),
  ('brandsIntro', to_jsonb('Supermarkets, hotels, restaurants, bakeries, and the rooms behind them.'::text)),
  ('testimonialsTitle', to_jsonb('How the work is judged'::text)),
  ('testimonialsIntro', to_jsonb('Service, installation, and energy. The three things the work is judged by.'::text)),
  ('yearsValue', to_jsonb('35'::text)),
  ('yearsSuffix', to_jsonb('+'::text)),
  ('yearsLabel', to_jsonb('Years in the trade'::text)),
  ('unitsValue', to_jsonb('5000'::text)),
  ('unitsSuffix', to_jsonb('+'::text)),
  ('unitsLabel', to_jsonb('Units installed'::text)),
  ('serviceValue', to_jsonb('24/7'::text)),
  ('serviceSuffix', to_jsonb(''::text)),
  ('serviceLabel', to_jsonb('Customer service'::text)),
  ('focusValue', to_jsonb('Energy'::text)),
  ('focusSuffix', to_jsonb(''::text)),
  ('focusLabel', to_jsonb('Running cost, designed down'::text)),
  ('aboutEyebrow', to_jsonb('The practice'::text)),
  ('aboutTitle', to_jsonb('A small company that stays on the job.'::text)),
  ('aboutText', to_jsonb('Adamou Engineers is a family refrigeration practice. The people who specify the plant are the people who stand in the room when it is commissioned, and the people who come back when a seal fails on a Sunday.'::text)),
  ('aboutStory', to_jsonb('The work is commercial and industrial: display and storage units, cold rooms, and the systems behind supermarkets, hotels, restaurants, bakeries, and production floors. The installation should be straightforward for a site that is still trading. The equipment should use less energy than it has to. The service should be there when the temperature moves.'::text)),
  ('energyTitle', to_jsonb('Energy, decided at the start'::text)),
  ('energyText', to_jsonb('Set points, controls, doors, and the choice of plant decide the bill for the next decade. We specify for the goods and the hours a business actually keeps.'::text)),
  ('installTitle', to_jsonb('Installation around a live site'::text)),
  ('installText', to_jsonb('Most of these rooms cannot close for a week. The fit is planned so the business can keep receiving, cooking, and selling.'::text)),
  ('serviceTitle', to_jsonb('A line that is answered'::text)),
  ('serviceText', to_jsonb('Planned maintenance, and a 24/7 line when a cabinet or a cold room drifts. Service is the primary work of the company, not an add-on.'::text)),
  ('servicesEyebrow', to_jsonb('Services'::text)),
  ('servicesTitle', to_jsonb('Units, rooms, and the plant behind them.'::text)),
  ('servicesIntro', to_jsonb('Commercial refrigeration, industrial systems, and cold rooms. Specified, installed, and kept in range.'::text)),
  ('workEyebrow', to_jsonb('Work'::text)),
  ('workTitle', to_jsonb('Rooms that have to stay in range.'::text)),
  ('workIntro', to_jsonb('Supermarkets, hotels, restaurants, bakeries, production floors, and the cold rooms behind them.'::text)),
  ('careersEyebrow', to_jsonb('Careers'::text)),
  ('careersTitle', to_jsonb('A few people, close to the work.'::text)),
  ('careersIntro', to_jsonb('There is no large department to disappear into. The family is at the centre, with other engineers and installers who know the sites.'::text)),
  ('contactEyebrow', to_jsonb('Contact'::text)),
  ('contactTitle', to_jsonb('Tell us about the room.'::text)),
  ('contactIntro', to_jsonb('The goods, the hours, and when you need the temperature held. We will come back with a clear next step.'::text)),
  ('galleryImage1', to_jsonb(''::text)),
  ('galleryCaption1', to_jsonb(''::text)),
  ('galleryImage2', to_jsonb(''::text)),
  ('galleryCaption2', to_jsonb(''::text)),
  ('galleryImage3', to_jsonb(''::text)),
  ('galleryCaption3', to_jsonb(''::text)),
  ('galleryImage4', to_jsonb(''::text)),
  ('galleryCaption4', to_jsonb(''::text))
on conflict (key) do nothing;

insert into public.services (name, summary, description, category, accent, is_featured, display_order)
select * from (values
  ('Commercial refrigeration', 'Cabinets, displays, and prep rooms for shops and hospitality.', 'Reach-in cabinets, display cases, back-bar coolers, and the smaller plant that keeps a trading floor in range. Specified for the goods you sell and the hours you keep, then installed so the shop can stay open.', 'Commercial', 'cold', true, 1),
  ('Industrial refrigeration', 'Plant, racks, and process cooling for production floors.', 'Larger systems for production and storage: racks, condensers, and the pipework that has to be right the first time. We design for service access, not only for the day of handover.', 'Industrial', 'heat', true, 2),
  ('Cold rooms', 'Rooms built around the goods, the door, and the people using them.', 'Chilled and frozen rooms for supermarkets, hotels, restaurants, bakeries, and stores. The panel, the door, the floor, and the plant are treated as one job, so the room holds temperature without wasting energy.', 'Cold rooms', 'mid', true, 3),
  ('Display and storage units', 'The units customers see, and the ones they never should have to think about.', 'A wide set of refrigeration units for retail and back of house. We help you choose what fits the line, then install and commission it so the set point is real, not a sticker.', 'Commercial', 'cold', true, 4),
  ('Installation and commissioning', 'A fit planned around a site that is still working.', 'Surveys, a clear sequence, and a handover that includes the people who will use the room. Most sites cannot close. The plan starts from that fact.', 'Service', 'mid', false, 5),
  ('Service and maintenance', 'Planned visits, and a 24/7 line when the temperature moves.', 'Maintenance that keeps seals, drains, fans, and controls from becoming a Saturday night call. When a call does come, it is answered.', 'Service', 'heat', false, 6)
) as seed(name, summary, description, category, accent, is_featured, display_order)
where not exists (select 1 from public.services);

insert into public.projects (title, sector, summary, description, year, image_url, is_featured, display_order)
select * from (values
  ('Supermarket floors', 'Supermarkets', 'Display lines, cold rooms, and the plant that feeds a trading day.', 'Cabinets on the floor and rooms in the back, set up so staff can load and close without fighting the equipment. Energy use is part of the specification, not an afterthought.', 'Ongoing', '', true, 1),
  ('Hotel kitchens and stores', 'Hotels', 'Back-of-house rooms that have to be ready before service.', 'Cold rooms and kitchen refrigeration for hotels that serve early and late. Installation is planned around a kitchen that still has to plate.', 'Ongoing', '', true, 2),
  ('Restaurant lines', 'Restaurants', 'Prep, pass, and storage in rooms that are never empty.', 'Compact plant, reliable cabinets, and rooms sized to the menu. The measure of the job is a service that does not stop to wait on a fridge.', 'Ongoing', '', true, 3),
  ('Bakeries', 'Bakeries', 'Retarders, cold rooms, and storage that follow the night shift.', 'Dough and finished goods need different temperatures and different timing. We fit rooms and units around the bake, including the hours when the shop is dark.', 'Ongoing', '', true, 4),
  ('Production floors', 'Production', 'Industrial refrigeration for food that cannot leave range.', 'Process and storage cooling where a drift is a real loss. Access for service is designed in, so a repair does not mean a dismantle.', 'Ongoing', '', true, 5),
  ('Cold storage', 'Cold storage', 'Rooms that hold bulk goods at a steady temperature.', 'Larger rooms, heavier doors, and plant chosen for long running hours. The aim is a stable room and a bill that reflects that stability.', 'Ongoing', '', true, 6)
) as seed(title, sector, summary, description, year, image_url, is_featured, display_order)
where not exists (select 1 from public.projects);

insert into public.testimonials (quote, author, role, sector, display_order)
select * from (values
  ('The room should be simple to load, simple to clean, and still in range at the end of a long day.', 'The practice', 'On installation', 'Service', 1),
  ('A plant that uses less energy is specified at the start. It is not a setting you hope for later.', 'The practice', 'On energy', 'Energy', 2),
  ('If the temperature moves at midnight, someone from this company picks up.', 'The practice', 'On service', 'Service', 3)
) as seed(quote, author, role, sector, display_order)
where not exists (select 1 from public.testimonials);

insert into public.brands (name, sector, display_order)
select * from (values
  ('Supermarkets', 'Retail', 1),
  ('Hotels', 'Hospitality', 2),
  ('Restaurants', 'Hospitality', 3),
  ('Bakeries', 'Food', 4),
  ('Food production', 'Industrial', 5),
  ('Catering', 'Hospitality', 6),
  ('Pharmacies', 'Retail', 7),
  ('Cold storage', 'Industrial', 8)
) as seed(name, sector, display_order)
where not exists (select 1 from public.brands);

insert into public.careers (title, location, employment_type, summary, description, is_open, display_order)
select * from (values
  ('Engineers and installers', 'Cyprus', 'To discuss', 'If you know refrigeration and you care how a room is handed over, write to us.', 'We are a family company with a few other people in the work. You would be on sites, with the plant, and with the clients who depend on it. Say what you have installed and what you want to be responsible for.', true, 1),
  ('Service technicians', 'Cyprus', 'To discuss', 'Planned maintenance, and the calls that come outside working hours.', 'The service side of the company is the point of the company. If you are calm on a fault, clear with a client, and careful with a room full of goods, we would like to hear from you.', true, 2)
) as seed(title, location, employment_type, summary, description, is_open, display_order)
where not exists (select 1 from public.careers);

insert into public.chapters (kicker, title, body, display_order)
select * from (values
  ('The practice', 'Family, and a few more hands', 'A small company. The family at the centre, and other engineers and installers who know the sites.', 1),
  ('The standard', 'Service before the brochure', 'The work is judged on how easily a system goes in, how little energy it wastes, and how quickly someone comes when it needs them.', 2),
  ('The range', 'From one cabinet to a cold room', 'Commercial units, industrial plant, and rooms built for storage, prep, display, and production.', 3),
  ('The hours', 'Temperature does not keep office hours', 'More than 35 years of being the people a kitchen, a shop floor, or a plant room calls.', 4)
) as seed(kicker, title, body, display_order)
where not exists (select 1 from public.chapters);
