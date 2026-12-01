-- Additive columns for rooms that have a real specification.
-- Safe to run after the original migration. Existing rows stay as they are.

alter table public.projects add column if not exists temperature text;
alter table public.projects add column if not exists dimensions text;
alter table public.projects add column if not exists insulation text;
alter table public.projects add column if not exists equipment text;
