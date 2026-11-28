-- 2.10.0: מעקב צפי החזרים מהעירייה - בקשות החזר שהוגשו וממתינות לתשלום.
-- אדיטיבי בלבד. RLS זהה לדפוס של parent_refunds (לפי ארגון דרך שנת הלימודים).
create table if not exists public.municipal_refunds (
  id uuid primary key default gen_random_uuid(),
  school_year_id uuid not null references public.school_years(id) on delete cascade,
  description text not null,
  amount numeric not null check (amount > 0),
  submitted_date date not null default current_date,
  status text not null default 'pending' check (status in ('pending','received')),
  received_at date,
  income_id uuid references public.income(id) on delete set null,
  notes text,
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.municipal_refunds enable row level security;

create policy mrefund_select on public.municipal_refunds for select
  using (school_year_id in (select id from public.school_years where organization_id in (select public.auth_user_org_ids())));
create policy mrefund_insert on public.municipal_refunds for insert
  with check (school_year_id in (select id from public.school_years where organization_id in (select public.auth_user_org_ids())));
create policy mrefund_update on public.municipal_refunds for update
  using (school_year_id in (select id from public.school_years where organization_id in (select public.auth_user_org_ids())))
  with check (school_year_id in (select id from public.school_years where organization_id in (select public.auth_user_org_ids())));
create policy mrefund_delete on public.municipal_refunds for delete
  using (school_year_id in (select id from public.school_years where organization_id in (select public.auth_user_org_ids())));

create index if not exists municipal_refunds_year_status_idx on public.municipal_refunds (school_year_id, status);
