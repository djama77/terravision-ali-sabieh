-- TERRAVISION – Ali-Sabieh
-- Neon PostgreSQL TEST migration adapted from the conceptual Supabase schema.
-- TEST ONLY: apply only to a newly created, empty Neon Free test database.
-- No application connection or real data import is authorized by this file.
-- RLS is enabled at the end; no permissive policies are created.

create extension if not exists pgcrypto;

do $$ begin
  create type public.project_status as enum ('idea','planned','ongoing','suspended','completed','cancelled');
exception when duplicate_object then null; end $$;
do $$ begin
  create type public.validation_status as enum ('draft','submitted','validated','returned','rejected','archived');
exception when duplicate_object then null; end $$;
do $$ begin
  create type public.user_role as enum ('technical_admin','regional_coordinator','institution_correspondent','project_manager','validator','reader');
exception when duplicate_object then null; end $$;
do $$ begin
  create type public.financial_type as enum ('initial_budget','revised_budget','secured_funding','commitment','disbursement','expenditure');
exception when duplicate_object then null; end $$;

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.institutions (
  id uuid primary key default gen_random_uuid(),
  code text unique,
  name text not null,
  institution_type text,
  contact_email text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_profiles (
  id uuid primary key default gen_random_uuid(),
  auth_subject text unique,
  full_name text not null,
  institution_id uuid references public.institutions(id),
  role public.user_role not null default 'reader',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  project_code text not null unique,
  title text not null,
  summary text,
  rationale text,
  objective text,
  sector text not null,
  sub_sector text,
  pnd_axis text,
  pnd_objective text,
  lead_institution_id uuid references public.institutions(id),
  status public.project_status not null default 'idea',
  planned_start date,
  planned_end date,
  actual_start date,
  actual_end date,
  currency_code char(3) not null default 'DJF',
  planned_beneficiaries numeric(16,2),
  actual_beneficiaries numeric(16,2),
  validation_state public.validation_status not null default 'draft',
  source_reference text,
  source_date date,
  created_by uuid references public.user_profiles(id),
  validated_by uuid references public.user_profiles(id),
  validated_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (planned_end is null or planned_start is null or planned_end >= planned_start),
  check (actual_end is null or actual_start is null or actual_end >= actual_start),
  check (planned_beneficiaries is null or planned_beneficiaries >= 0),
  check (actual_beneficiaries is null or actual_beneficiaries >= 0)
);

create table if not exists public.project_locations (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  locality text not null,
  site_name text,
  latitude numeric(10,7),
  longitude numeric(10,7),
  coordinate_source text,
  coordinate_precision text,
  created_at timestamptz not null default now(),
  check (latitude is null or latitude between -90 and 90),
  check (longitude is null or longitude between -180 and 180)
);

create table if not exists public.project_partners (
  project_id uuid not null references public.projects(id) on delete cascade,
  institution_id uuid not null references public.institutions(id),
  partner_role text,
  primary key (project_id, institution_id)
);

create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  activity_code text,
  title text not null,
  description text,
  responsible_institution_id uuid references public.institutions(id),
  responsible_user_id uuid references public.user_profiles(id),
  planned_start date,
  planned_end date,
  actual_start date,
  actual_end date,
  progress_percent numeric(5,2),
  validation_state public.validation_status not null default 'draft',
  source_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (progress_percent is null or progress_percent between 0 and 100),
  check (planned_end is null or planned_start is null or planned_end >= planned_start)
);

create table if not exists public.project_milestones (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  activity_id uuid references public.activities(id) on delete set null,
  title text not null,
  due_date date,
  completed_at date,
  status text not null default 'pending',
  evidence_reference text,
  created_at timestamptz not null default now()
);

create table if not exists public.physical_updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  activity_id uuid references public.activities(id) on delete set null,
  reference_period_start date not null,
  reference_period_end date not null,
  planned_quantity numeric(18,4),
  achieved_quantity numeric(18,4),
  unit text,
  narrative text,
  source_reference text not null,
  source_date date,
  validation_state public.validation_status not null default 'draft',
  submitted_by uuid references public.user_profiles(id),
  validated_by uuid references public.user_profiles(id),
  validated_at timestamptz,
  created_at timestamptz not null default now(),
  check (reference_period_end >= reference_period_start),
  check (planned_quantity is null or planned_quantity >= 0),
  check (achieved_quantity is null or achieved_quantity >= 0)
);

create table if not exists public.financial_updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  reference_period_start date not null,
  reference_period_end date not null,
  financial_category public.financial_type not null,
  amount numeric(18,2),
  currency_code char(3) not null default 'DJF',
  source_reference text not null,
  source_date date,
  comment text,
  validation_state public.validation_status not null default 'draft',
  submitted_by uuid references public.user_profiles(id),
  validated_by uuid references public.user_profiles(id),
  validated_at timestamptz,
  created_at timestamptz not null default now(),
  check (reference_period_end >= reference_period_start),
  check (amount is null or amount >= 0)
);

create table if not exists public.indicators (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  code text,
  title text not null,
  definition text not null,
  indicator_level text,
  unit text not null,
  calculation_method text,
  disaggregation text[],
  baseline_value numeric(18,4),
  baseline_date date,
  target_value numeric(18,4),
  target_date date,
  frequency text,
  source_description text not null,
  responsible_institution_id uuid references public.institutions(id),
  created_at timestamptz not null default now(),
  unique (project_id, code)
);

create table if not exists public.indicator_observations (
  id uuid primary key default gen_random_uuid(),
  indicator_id uuid not null references public.indicators(id) on delete cascade,
  period_start date not null,
  period_end date not null,
  observed_value numeric(18,4),
  observation_note text,
  source_reference text not null,
  source_date date,
  validation_state public.validation_status not null default 'draft',
  submitted_by uuid references public.user_profiles(id),
  validated_by uuid references public.user_profiles(id),
  validated_at timestamptz,
  created_at timestamptz not null default now(),
  check (period_end >= period_start)
);

create table if not exists public.project_risks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  description text,
  probability smallint check (probability between 1 and 5),
  impact smallint check (impact between 1 and 5),
  mitigation_action text,
  responsible_user_id uuid references public.user_profiles(id),
  due_date date,
  status text not null default 'open',
  reviewed_at date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.coordination_meetings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  meeting_date date not null,
  location text,
  purpose text,
  minutes_reference text,
  created_by uuid references public.user_profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.coordination_actions (
  id uuid primary key default gen_random_uuid(),
  meeting_id uuid references public.coordination_meetings(id) on delete set null,
  project_id uuid references public.projects(id) on delete set null,
  description text not null,
  responsible_institution_id uuid references public.institutions(id),
  responsible_user_id uuid references public.user_profiles(id),
  due_date date,
  status text not null default 'open',
  completion_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.project_documents (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  document_type text,
  title text not null,
  storage_path text,
  source_reference text,
  document_date date,
  access_classification text not null default 'internal',
  uploaded_by uuid references public.user_profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.audit_log (
  id bigint generated always as identity primary key,
  table_name text not null,
  record_id uuid,
  operation text not null,
  actor_id uuid references public.user_profiles(id),
  occurred_at timestamptz not null default now(),
  old_values jsonb,
  new_values jsonb,
  reason text
);

create index if not exists idx_projects_sector on public.projects(sector);
create index if not exists idx_projects_status on public.projects(status);
create index if not exists idx_projects_lead_institution on public.projects(lead_institution_id);
create index if not exists idx_activities_project on public.activities(project_id);
create index if not exists idx_physical_updates_project_period on public.physical_updates(project_id, reference_period_end);
create index if not exists idx_financial_updates_project_period on public.financial_updates(project_id, reference_period_end);
create index if not exists idx_indicator_observations_indicator_period on public.indicator_observations(indicator_id, period_end);
create index if not exists idx_project_locations_project on public.project_locations(project_id);

do $$ declare t text; begin
  foreach t in array array['institutions','user_profiles','projects','activities','project_risks','coordination_actions'] loop
    execute format('drop trigger if exists set_updated_at on public.%I', t);
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()', t);
  end loop;
end $$;

-- RLS is enabled as a security guardrail. Add reviewed, role-aware policies before
-- connecting a client application. No permissive policies are created in this migration.
alter table public.institutions enable row level security;
alter table public.user_profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_locations enable row level security;
alter table public.project_partners enable row level security;
alter table public.activities enable row level security;
alter table public.project_milestones enable row level security;
alter table public.physical_updates enable row level security;
alter table public.financial_updates enable row level security;
alter table public.indicators enable row level security;
alter table public.indicator_observations enable row level security;
alter table public.project_risks enable row level security;
alter table public.coordination_meetings enable row level security;
alter table public.coordination_actions enable row level security;
alter table public.project_documents enable row level security;
alter table public.audit_log enable row level security;

comment on schema public is 'TERRAVISION Ali-Sabieh – isolated Neon TEST database; no production data';

-- Neon does not provide Supabase auth.users. user_profiles.id is a local profile UUID.
-- auth_subject is reserved for a future external identity provider subject; it is not an authorization source by itself.
-- RLS is enabled but policies are intentionally absent: application access must remain unconfigured until role policies are reviewed.
