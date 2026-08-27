-- Initial schema for Health Partners portal + public site.
-- Clerk is the identity provider; RLS policies read auth.jwt() ->> 'sub' as
-- the Clerk user id once the Clerk -> Supabase JWT template is configured.

create table if not exists organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists memberships (
  id uuid primary key default gen_random_uuid(),
  clerk_user_id text not null,
  organization_id uuid not null references organizations (id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'admin', 'member')),
  created_at timestamptz not null default now(),
  unique (clerk_user_id, organization_id)
);

create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations (id) on delete cascade,
  service_type text not null,
  requested_at timestamptz not null,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations (id) on delete cascade,
  booking_id uuid references bookings (id) on delete set null,
  storage_path text not null,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  excerpt text,
  body_md text not null,
  hero_image text,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  message text not null,
  source text not null default 'contact_page',
  created_at timestamptz not null default now()
);

alter table organizations enable row level security;
alter table memberships enable row level security;
alter table bookings enable row level security;
alter table reports enable row level security;
alter table articles enable row level security;
alter table leads enable row level security;

-- Members can see their own organization and fellow members.
create policy "Members can view their organization"
  on organizations for select
  using (
    id in (
      select organization_id from memberships
      where clerk_user_id = auth.jwt() ->> 'sub'
    )
  );

create policy "Members can view memberships in their organization"
  on memberships for select
  using (
    organization_id in (
      select organization_id from memberships
      where clerk_user_id = auth.jwt() ->> 'sub'
    )
  );

-- Bookings and reports are scoped to the requesting member's organization.
create policy "Members can view their organization's bookings"
  on bookings for select
  using (
    organization_id in (
      select organization_id from memberships
      where clerk_user_id = auth.jwt() ->> 'sub'
    )
  );

create policy "Members can create bookings for their organization"
  on bookings for insert
  with check (
    organization_id in (
      select organization_id from memberships
      where clerk_user_id = auth.jwt() ->> 'sub'
    )
  );

create policy "Members can view their organization's reports"
  on reports for select
  using (
    organization_id in (
      select organization_id from memberships
      where clerk_user_id = auth.jwt() ->> 'sub'
    )
  );

-- Knowledge Hub articles are publicly readable once published.
create policy "Published articles are public"
  on articles for select
  using (published_at is not null);

-- Public contact/FNP forms may insert leads but never read them back.
create policy "Anyone can submit a lead"
  on leads for insert
  with check (true);
