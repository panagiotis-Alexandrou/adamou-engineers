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
  temperature text,
  dimensions text,
  insulation text,
  equipment text,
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
  ('discipline', to_jsonb('Ψύξη'::text)),
  ('phone', to_jsonb(''::text)),
  ('email', to_jsonb(''::text)),
  ('address', to_jsonb('Κύπρος'::text)),
  ('mapUrl', to_jsonb(''::text)),
  ('hours', to_jsonb('Γραμμή service, 24 ώρες'::text)),
  ('emergencyNote', to_jsonb('Για βλάβη θερμοκρασίας, καλέστε τη γραμμή.'::text)),
  ('facebook', to_jsonb(''::text)),
  ('instagram', to_jsonb(''::text)),
  ('linkedin', to_jsonb(''::text)),
  ('whatsappUrl', to_jsonb(''::text)),
  ('formspreeId', to_jsonb(''::text)),
  ('heroEyebrow', to_jsonb('Ψύξη · Κύπρος'::text)),
  ('heroTitle', to_jsonb('Ψυκτικοί θάλαμοι και μηχανήματα.'::text)),
  ('heroAccent', to_jsonb('Μπαίνουν, και μένουμε.'::text)),
  ('heroIntro', to_jsonb('Επαγγελματική και βιομηχανική ψύξη για χώρους που δεν σηκώνουν απόκλιση. Η G. Adamou Engineers, πάνω από 35 χρόνια, εγκαθιστά και προσέχει τα μηχανήματα πίσω από σούπερ μάρκετ, ξενοδοχεία, εστιατόρια και αρτοποιεία.'::text)),
  ('heroNote', to_jsonb('Service. Εγκατάσταση που δεν κλείνει το μαγαζί. Ενέργεια που μετράει από την αρχή.'::text)),
  ('brandsTitle', to_jsonb('Πού κάθεται η δουλειά'::text)),
  ('brandsIntro', to_jsonb('Σούπερ μάρκετ, ξενοδοχεία, εστιατόρια, αρτοποιεία, και οι θάλαμοι πίσω τους.'::text)),
  ('testimonialsTitle', to_jsonb('Πώς κρίνεται η δουλειά'::text)),
  ('testimonialsIntro', to_jsonb('Service, εγκατάσταση και ενέργεια. Σε αυτά κρίνεται.'::text)),
  ('yearsValue', to_jsonb('35'::text)),
  ('yearsSuffix', to_jsonb('+'::text)),
  ('yearsLabel', to_jsonb('Χρόνια στο επάγγελμα'::text)),
  ('unitsValue', to_jsonb('5000'::text)),
  ('unitsSuffix', to_jsonb('+'::text)),
  ('unitsLabel', to_jsonb('Μονάδες που μπήκαν'::text)),
  ('serviceValue', to_jsonb('24/7'::text)),
  ('serviceSuffix', to_jsonb(''::text)),
  ('serviceLabel', to_jsonb('Εξυπηρέτηση'::text)),
  ('focusValue', to_jsonb('Ενέργεια'::text)),
  ('focusSuffix', to_jsonb(''::text)),
  ('focusLabel', to_jsonb('Το κόστος λειτουργίας, από την αρχή'::text)),
  ('aboutEyebrow', to_jsonb('Το γραφείο'::text)),
  ('aboutTitle', to_jsonb('Μικρή εταιρεία που μένει στη δουλειά.'::text)),
  ('aboutText', to_jsonb('Η Adamou Engineers είναι οικογενειακό γραφείο ψύξης. Όποιος ορίζει το μηχάνημα είναι στον χώρο την ημέρα της παράδοσης, και ξανάρχεται όταν ένα λάστιχο χαλάσει Κυριακή.'::text)),
  ('aboutStory', to_jsonb('Η δουλειά είναι εμπορική και βιομηχανική: βιτρίνες, θάλαμοι, και τα συστήματα πίσω από σούπερ μάρκετ, ξενοδοχεία, εστιατόρια, αρτοποιεία και παραγωγή. Δεν προσαρμόζουμε την επιχείρηση στο μηχάνημα. Προσαρμόζουμε το μηχάνημα στην επιχείρηση. Η εγκατάσταση γίνεται σε μαγαζί που δουλεύει. Ο εξοπλισμός πρέπει να καίει λιγότερο από όσο αντέχει. Το service είναι εκεί όταν κινηθεί η θερμοκρασία.'::text)),
  ('energyTitle', to_jsonb('Η ενέργεια κρίνεται στην αρχή'::text)),
  ('energyText', to_jsonb('Το κόστος ενός θαλάμου δεν είναι η αγορά. Είναι το ρεύμα, η συντήρηση, η ζωή του μηχανήματος και μια στάση που χαλάει εμπόρευμα. Σημεία, έλεγχοι, πόρτες και επιλογή μηχανήματος ορίζουν τον λογαριασμό για την επόμενη δεκαετία.'::text)),
  ('installTitle', to_jsonb('Εγκατάσταση σε μαγαζί που δουλεύει'::text)),
  ('installText', to_jsonb('Οι περισσότεροι χώροι δεν κλείνουν για μια εβδομάδα. Η τοποθέτηση σχεδιάζεται ώστε η επιχείρηση να συνεχίζει να παραλαμβάνει, να μαγειρεύει και να πουλάει.'::text)),
  ('serviceTitle', to_jsonb('Η γραμμή απαντά'::text)),
  ('serviceText', to_jsonb('Μια βλάβη δεν είναι μόνο τεχνικό θέμα. Χάνεται εμπόρευμα και σταματά η μέρα του μαγαζιού. Υπάρχει προγραμματισμένη συντήρηση, και γραμμή όλο το εικοσιτετράωρο όταν ένας θάλαμος φύγει από το εύρος. Το service είναι η κύρια δουλειά της εταιρείας.'::text)),
  ('servicesEyebrow', to_jsonb('Υπηρεσίες'::text)),
  ('servicesTitle', to_jsonb('Θάλαμοι, βιτρίνες, και το μηχάνημα από πίσω.'::text)),
  ('servicesIntro', to_jsonb('Ψυκτικοί θάλαμοι, εμπορική ψύξη και κεντρικά συστήματα. Ορίζονται, μπαίνουν, και μένουν στο εύρος.'::text)),
  ('workEyebrow', to_jsonb('Έργα'::text)),
  ('workTitle', to_jsonb('Χώροι που πρέπει να μείνουν στο εύρος.'::text)),
  ('workIntro', to_jsonb('Σούπερ μάρκετ, ξενοδοχεία, εστιατόρια, αρτοποιεία, παραγωγή, και οι θάλαμοι πίσω τους.'::text)),
  ('careersEyebrow', to_jsonb('Θέσεις'::text)),
  ('careersTitle', to_jsonb('Λίγοι άνθρωποι, κοντά στη δουλειά.'::text)),
  ('careersIntro', to_jsonb('Δεν υπάρχει μεγάλο τμήμα για να χαθεί κανείς. Η οικογένεια είναι στο κέντρο, μαζί με άλλους μηχανικούς και τεχνίτες που ξέρουν τα έργα.'::text)),
  ('contactEyebrow', to_jsonb('Επικοινωνία'::text)),
  ('contactTitle', to_jsonb('Πείτε μας για τον χώρο.'::text)),
  ('contactIntro', to_jsonb('Το εμπόρευμα, το ωράριο, και πότε πρέπει να κρατηθεί η θερμοκρασία. Θα απαντήσουμε με το επόμενο βήμα.'::text)),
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
  ('Ψυκτικοί θάλαμοι', 'Θάλαμοι φτιαγμένοι γύρω από το εμπόρευμα, την πόρτα και τους ανθρώπους.', 'Συντήρηση και κατάψυξη για σούπερ μάρκετ, ξενοδοχεία, εστιατόρια, αρτοποιεία και αποθήκες. Πάνελ, πόρτα, δάπεδο και μηχάνημα είναι μία δουλειά, ώστε ο θάλαμος να κρατά θερμοκρασία χωρίς να σπαταλά ενέργεια.', 'Θάλαμοι', 'mid', true, 1),
  ('Εμπορικά ψυγεία και βιτρίνες', 'Τα ψυγεία που βλέπει ο πελάτης, και όσα δεν πρέπει να τον απασχολούν.', 'Βιτρίνες, ντουλάπες και ψυγεία πάγκου για κατάστημα και κουζίνα. Η επιλογή γίνεται για το εμπόρευμα και το ωράριο, και η τοποθέτηση γίνεται ώστε το μαγαζί να μείνει ανοιχτό.', 'Εμπορική ψύξη', 'cold', true, 2),
  ('Κεντρικά συστήματα', 'Μηχανήματα για πολλές μονάδες, με σταθερή λειτουργία.', 'Κεντρική ψύξη για εγκαταστάσεις με πολλούς θαλάμους ή βιτρίνες. Η διαστασιολόγηση γίνεται για αυτό το έργο, με πρόσβαση για service, όχι μόνο για την ημέρα της παράδοσης.', 'Βιομηχανική ψύξη', 'heat', true, 3),
  ('Εγκατάσταση και παράδοση', 'Τοποθέτηση γύρω από μαγαζί που συνεχίζει να δουλεύει.', 'Αποτύπωση, σαφής σειρά εργασιών, και παράδοση σε όσους θα χρησιμοποιούν τον χώρο. Τα περισσότερα μαγαζιά δεν κλείνουν. Από εκεί ξεκινά το σχέδιο.', 'Εγκατάσταση', 'mid', false, 4),
  ('Service και συντήρηση', 'Προγραμματισμένες επισκέψεις, και γραμμή όταν κινηθεί η θερμοκρασία.', 'Συντήρηση που κρατά λάστιχα, αποχετεύσεις, ανεμιστήρες και ελέγχους πριν γίνουν κλήση Σαββάτου. Όταν η κλήση έρθει, απαντιέται.', 'Service', 'heat', true, 5)
) as seed(name, summary, description, category, accent, is_featured, display_order)
where not exists (select 1 from public.services);

insert into public.projects (title, sector, summary, description, year, temperature, dimensions, insulation, equipment, image_url, is_featured, display_order)
select * from (values
  ('Χώροι σούπερ μάρκετ', 'Σούπερ μάρκετ', 'Γραμμές βιτρινών, θάλαμοι, και το μηχάνημα που τροφοδοτεί την ημέρα.', 'Ψυγεία στο πάτωμα και θάλαμοι πίσω, στημένοι ώστε το προσωπικό να φορτώνει και να κλείνει χωρίς να παλεύει με τον εξοπλισμό. Η κατανάλωση είναι μέρος της προδιαγραφής.', 'Σε εξέλιξη', '', '', '', '', '', true, 1),
  ('Κουζίνες και αποθήκες ξενοδοχείων', 'Ξενοδοχεία', 'Θάλαμοι που πρέπει να είναι έτοιμοι πριν το service.', 'Θάλαμοι και ψύξη κουζίνας για ξενοδοχεία που σερβίρουν νωρίς και αργά. Η εγκατάσταση σχεδιάζεται γύρω από κουζίνα που συνεχίζει να βγάζει πιάτα.', 'Σε εξέλιξη', '', '', '', '', '', true, 2),
  ('Γραμμές εστιατορίων', 'Εστιατόρια', 'Προετοιμασία, πάσο και αποθήκη σε χώρους που δεν αδειάζουν.', 'Συμπαγές μηχάνημα, σταθερά ψυγεία, και θάλαμοι στο μέγεθος του μενού. Το μέτρο της δουλειάς είναι ένα service που δεν σταματά για να περιμένει ένα ψυγείο.', 'Σε εξέλιξη', '', '', '', '', '', true, 3),
  ('Αρτοποιεία', 'Αρτοποιεία', 'Θάλαμοι ωρίμανσης, συντήρηση, και αποθήκευση για τη νυχτερινή βάρδια.', 'Η ζύμη και το έτοιμο προϊόν θέλουν άλλη θερμοκρασία και άλλο χρόνο. Οι θάλαμοι και οι μονάδες ακολουθούν το ψήσιμο, και τις ώρες που το κατάστημα είναι σκοτεινό.', 'Σε εξέλιξη', '', '', '', '', '', true, 4),
  ('Χώροι παραγωγής', 'Παραγωγή', 'Βιομηχανική ψύξη για τρόφιμο που δεν βγαίνει από το εύρος.', 'Ψύξη παραγωγής και αποθήκευσης, όπου μια απόκλιση είναι πραγματική απώλεια. Η πρόσβαση για service μπαίνει στο σχέδιο, ώστε μια επισκευή να μην σημαίνει ξήλωμα.', 'Σε εξέλιξη', '', '', '', '', '', true, 5),
  ('Ψυχρή αποθήκευση', 'Αποθήκευση', 'Θάλαμοι που κρατούν χύμα εμπόρευμα σε σταθερή θερμοκρασία.', 'Μεγαλύτεροι θάλαμοι, βαρύτερες πόρτες, και μηχάνημα για πολλές ώρες λειτουργίας. Ο στόχος είναι σταθερός χώρος και λογαριασμός που ακολουθεί αυτή τη σταθερότητα.', 'Σε εξέλιξη', '', '', '', '', '', true, 6)
) as seed(title, sector, summary, description, year, temperature, dimensions, insulation, equipment, image_url, is_featured, display_order)
where not exists (select 1 from public.projects);

insert into public.testimonials (quote, author, role, sector, display_order)
select * from (values
  ('Ο θάλαμος πρέπει να φορτώνεται εύκολα, να καθαρίζεται εύκολα, και να είναι στο εύρος στο τέλος μιας μεγάλης ημέρας.', 'Το γραφείο', 'Για την εγκατάσταση', 'Service', 1),
  ('Μηχάνημα που καίει λιγότερο ορίζεται στην αρχή. Δεν είναι ρύθμιση που την ελπίζεις μετά.', 'Το γραφείο', 'Για την ενέργεια', 'Ενέργεια', 2),
  ('Αν η θερμοκρασία κινηθεί τα μεσάνυχτα, κάποιος από αυτή την εταιρεία σηκώνει το τηλέφωνο.', 'Το γραφείο', 'Για το service', 'Service', 3)
) as seed(quote, author, role, sector, display_order)
where not exists (select 1 from public.testimonials);

insert into public.brands (name, sector, display_order)
select * from (values
  ('Σούπερ μάρκετ', 'Λιανική', 1),
  ('Ξενοδοχεία', 'Φιλοξενία', 2),
  ('Εστιατόρια', 'Φιλοξενία', 3),
  ('Αρτοποιεία', 'Τρόφιμα', 4),
  ('Παραγωγή τροφίμων', 'Βιομηχανία', 5),
  ('Catering', 'Φιλοξενία', 6),
  ('Φαρμακεία', 'Λιανική', 7),
  ('Ψυχρή αποθήκευση', 'Βιομηχανία', 8)
) as seed(name, sector, display_order)
where not exists (select 1 from public.brands);

insert into public.careers (title, location, employment_type, summary, description, is_open, display_order)
select * from (values
  ('Μηχανικοί και τεχνίτες εγκατάστασης', 'Κύπρος', 'Προς συζήτηση', 'Αν ξέρετε ψύξη και σας νοιάζει πώς παραδίδεται ένας θάλαμος, γράψτε μας.', 'Είμαστε οικογενειακή εταιρεία με λίγους ακόμη ανθρώπους στη δουλειά. Θα είστε στα έργα, στο μηχάνημα, και με τους πελάτες που το έχουν ανάγκη. Πείτε τι έχετε εγκαταστήσει και για τι θέλετε να είστε υπεύθυνοι.', true, 1),
  ('Τεχνικοί service', 'Κύπρος', 'Προς συζήτηση', 'Προγραμματισμένη συντήρηση, και κλήσεις έξω από το ωράριο.', 'Η πλευρά του service είναι ο λόγος της εταιρείας. Αν είστε ήρεμοι σε μια βλάβη, σαφείς με τον πελάτη, και προσεκτικοί σε έναν χώρο γεμάτο εμπόρευμα, θέλουμε να σας ακούσουμε.', true, 2)
) as seed(title, location, employment_type, summary, description, is_open, display_order)
where not exists (select 1 from public.careers);

insert into public.chapters (kicker, title, body, display_order)
select * from (values
  ('01', 'Κατανοούμε', 'Βλέπουμε τον χώρο, τη θερμοκρασία που πρέπει να κρατήσει, τι αποθηκεύεται και πώς δουλεύει η επιχείρηση μέσα στην ημέρα.', 1),
  ('02', 'Σχεδιάζουμε', 'Υπολογίζουμε το φορτίο και διαλέγουμε θάλαμο και μηχάνημα για αυτή τη δουλειά, όχι από γενικό κατάλογο.', 2),
  ('03', 'Κατασκευάζουμε', 'Η εγκατάσταση γίνεται με ακρίβεια, γύρω από μαγαζί που συνεχίζει να δουλεύει. Η παράδοση περιλαμβάνει όσους θα χρησιμοποιούν τον χώρο.', 3),
  ('04', 'Ρυθμίζουμε', 'Σημεία λειτουργίας, πόρτες και έλεγχοι. Η κατανάλωση κρίνεται εδώ, όχι μετά τον πρώτο λογαριασμό.', 4),
  ('05', 'Μένουμε', 'Προληπτική συντήρηση και γραμμή όταν η θερμοκρασία φύγει. Η παράδοση δεν είναι το τέλος της δουλειάς.', 5)
) as seed(kicker, title, body, display_order)
where not exists (select 1 from public.chapters);
