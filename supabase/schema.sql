-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- ============================================================================
-- PROFILES TABLE
-- ============================================================================
-- This table extends auth.users with additional profile information
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  full_name text,
  role text check (role in ('admin', 'owner', 'skipper', 'keyholder')) default 'owner',
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Enable RLS
alter table public.profiles enable row level security;

-- RLS: Users can read their own profile
create policy "Users can read own profile" on public.profiles
  for select using (auth.uid() = id);

-- RLS: Users can update their own profile (limited fields)
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

-- RLS: Admins can read all profiles
create policy "Admins can read all profiles" on public.profiles
  for select using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================================================
-- VESSELS TABLE
-- ============================================================================
create table public.vessels (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  make text,
  model text,
  year integer,
  hin_cin text,
  loa_ft numeric(5, 2),
  beam_ft numeric(5, 2),
  draft_ft numeric(5, 2),
  engine_summary text,
  home_marina text,
  berth text,
  hero_image_path text,
  notes text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Enable RLS
alter table public.vessels enable row level security;

-- RLS: Users can read vessels they are members of
create policy "Users can read own vessels" on public.vessels
  for select using (
    exists (
      select 1 from public.vessel_members
      where vessel_id = vessels.id and user_id = auth.uid()
    )
  );

-- RLS: Admins can read all vessels
create policy "Admins can read all vessels" on public.vessels
  for select using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- RLS: Admins can insert/update/delete vessels
create policy "Admins can manage vessels" on public.vessels
  for all using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================================================
-- VESSEL MEMBERS TABLE (Many-to-many: users ↔ vessels)
-- ============================================================================
create table public.vessel_members (
  id uuid default uuid_generate_v4() primary key,
  vessel_id uuid references public.vessels on delete cascade not null,
  user_id uuid references public.profiles on delete cascade not null,
  role text check (role in ('owner', 'admin', 'skipper', 'keyholder')) default 'owner',
  can_approve_spend boolean default false,
  approval_limit_gbp numeric(10, 2),
  general_approval_rules text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null,
  unique(vessel_id, user_id)
);

-- Enable RLS
alter table public.vessel_members enable row level security;

-- RLS: Users can read vessel_members for vessels they belong to
create policy "Users can read own vessel memberships" on public.vessel_members
  for select using (
    user_id = auth.uid() or
    exists (
      select 1 from public.vessel_members vm
      where vm.vessel_id = vessel_members.vessel_id and vm.user_id = auth.uid()
    )
  );

-- RLS: Admins can read all vessel_members
create policy "Admins can read all vessel memberships" on public.vessel_members
  for select using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- RLS: Admins can manage vessel_members
create policy "Admins can manage vessel memberships" on public.vessel_members
  for all using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================================================
-- VESSEL CONTACTS TABLE (Emergency & Key Contacts)
-- ============================================================================
create table public.vessel_contacts (
  id uuid default uuid_generate_v4() primary key,
  vessel_id uuid references public.vessels on delete cascade not null,
  name text not null,
  role_category text,
  company text,
  phone_primary text,
  phone_secondary text,
  email text,
  location_coverage text,
  notes text,
  priority integer default 0,
  is_emergency boolean default false,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Enable RLS
alter table public.vessel_contacts enable row level security;

-- RLS: Users can read contacts for vessels they belong to
create policy "Users can read vessel contacts" on public.vessel_contacts
  for select using (
    exists (
      select 1 from public.vessel_members
      where vessel_id = vessel_contacts.vessel_id and user_id = auth.uid()
    )
  );

-- RLS: Admins can manage contacts
create policy "Admins can manage vessel contacts" on public.vessel_contacts
  for all using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================================================
-- OWNER/CUSTOMER DETAILS TABLE
-- ============================================================================
-- This stores the primary owner contact info per vessel
create table public.vessel_owners (
  id uuid default uuid_generate_v4() primary key,
  vessel_id uuid references public.vessels on delete cascade not null,
  full_name text not null,
  phone text,
  email text,
  preferred_contact_method text check (preferred_contact_method in ('email', 'phone', 'whatsapp')),
  best_time_to_contact text,
  billing_address text,
  notes text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null,
  unique(vessel_id)
);

-- Enable RLS
alter table public.vessel_owners enable row level security;

-- RLS: Users can read owners for vessels they belong to
create policy "Users can read vessel owners" on public.vessel_owners
  for select using (
    exists (
      select 1 from public.vessel_members
      where vessel_id = vessel_owners.vessel_id and user_id = auth.uid()
    )
  );

-- RLS: Admins can manage owners
create policy "Admins can manage vessel owners" on public.vessel_owners
  for all using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================================================
-- AUTHORIZED CONTACTS TABLE (Secondary owners, partners, etc.)
-- ============================================================================
create table public.authorized_contacts (
  id uuid default uuid_generate_v4() primary key,
  vessel_id uuid references public.vessels on delete cascade not null,
  full_name text not null,
  role text,
  phone text,
  email text,
  notes text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Enable RLS
alter table public.authorized_contacts enable row level security;

-- RLS: Users can read authorized contacts for vessels they belong to
create policy "Users can read authorized contacts" on public.authorized_contacts
  for select using (
    exists (
      select 1 from public.vessel_members
      where vessel_id = authorized_contacts.vessel_id and user_id = auth.uid()
    )
  );

-- RLS: Admins can manage authorized contacts
create policy "Admins can manage authorized contacts" on public.authorized_contacts
  for all using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================================================
-- DOCUMENTS TABLE (Document Vault + Compliance)
-- ============================================================================
create type document_type as enum (
  'insurance_certificate',
  'insurance_policy_schedule',
  'bill_of_sale',
  'builders_certificate',
  'registration_ssr',
  'registration_part_i',
  'registration_mca',
  'proof_of_vat',
  'survey_report',
  'service_invoice',
  'maintenance_invoice',
  'manual',
  'warranty',
  'other'
);

create table public.documents (
  id uuid default uuid_generate_v4() primary key,
  vessel_id uuid references public.vessels on delete cascade not null,
  type document_type not null,
  title text not null,
  issuer text,
  issue_date date,
  expiry_date date,
  remind_offsets_days integer[] default array[30, 14, 7],
  file_path text not null,
  mime_type text,
  file_size bigint,
  uploaded_by uuid references public.profiles on delete set null,
  notes text,
  last_reminded_at timestamptz,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Enable RLS
alter table public.documents enable row level security;

-- RLS: Users can read documents for vessels they belong to
create policy "Users can read vessel documents" on public.documents
  for select using (
    exists (
      select 1 from public.vessel_members
      where vessel_id = documents.vessel_id and user_id = auth.uid()
    )
  );

-- RLS: Users can insert documents for vessels they belong to
create policy "Users can insert documents" on public.documents
  for insert with check (
    exists (
      select 1 from public.vessel_members
      where vessel_id = documents.vessel_id and user_id = auth.uid()
    )
  );

-- RLS: Admins can manage all documents
create policy "Admins can manage documents" on public.documents
  for all using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================================================
-- DOCUMENT REMINDER LOG TABLE (Prevent duplicate reminders)
-- ============================================================================
create table public.document_reminders (
  id uuid default uuid_generate_v4() primary key,
  document_id uuid references public.documents on delete cascade not null,
  offset_days integer not null,
  sent_at timestamptz default now() not null,
  sent_to_email text not null,
  unique(document_id, offset_days, sent_to_email)
);

-- Enable RLS
alter table public.document_reminders enable row level security;

-- RLS: Only service role can manage reminders (via service role key in API)
create policy "Service role can manage reminders" on public.document_reminders
  for all using (false); -- This will be bypassed via service role key

-- ============================================================================
-- REPORTS TABLE
-- ============================================================================
create table public.reports (
  id uuid default uuid_generate_v4() primary key,
  vessel_id uuid references public.vessels on delete cascade not null,
  title text not null,
  summary text,
  notes text,
  pdf_path text,
  created_by uuid references public.profiles on delete set null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Enable RLS
alter table public.reports enable row level security;

-- RLS: Users can read reports for vessels they belong to
create policy "Users can read vessel reports" on public.reports
  for select using (
    exists (
      select 1 from public.vessel_members
      where vessel_id = reports.vessel_id and user_id = auth.uid()
    )
  );

-- RLS: Admins can manage reports
create policy "Admins can manage reports" on public.reports
  for all using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================================================
-- REPORT PHOTOS TABLE
-- ============================================================================
create table public.report_photos (
  id uuid default uuid_generate_v4() primary key,
  report_id uuid references public.reports on delete cascade not null,
  photo_path text not null,
  caption text,
  display_order integer default 0,
  created_at timestamptz default now() not null
);

-- Enable RLS
alter table public.report_photos enable row level security;

-- RLS: Users can read report photos for reports they can access
create policy "Users can read report photos" on public.report_photos
  for select using (
    exists (
      select 1 from public.reports r
      join public.vessel_members vm on vm.vessel_id = r.vessel_id
      where r.id = report_photos.report_id and vm.user_id = auth.uid()
    )
  );

-- RLS: Admins can manage report photos
create policy "Admins can manage report photos" on public.report_photos
  for all using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================================================
-- TICKETS TABLE
-- ============================================================================
create type ticket_status as enum (
  'new',
  'in_review',
  'quote_sent',
  'approved',
  'in_progress',
  'completed',
  'blocked'
);

create type ticket_priority as enum ('low', 'medium', 'high', 'urgent');

create table public.tickets (
  id uuid default uuid_generate_v4() primary key,
  vessel_id uuid references public.vessels on delete cascade not null,
  category text,
  priority ticket_priority default 'medium',
  title text not null,
  description text,
  status ticket_status default 'new',
  created_by uuid references public.profiles on delete set null,
  assigned_to uuid references public.profiles on delete set null,
  internal_notes text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Enable RLS
alter table public.tickets enable row level security;

-- RLS: Users can read tickets for vessels they belong to
create policy "Users can read vessel tickets" on public.tickets
  for select using (
    exists (
      select 1 from public.vessel_members
      where vessel_id = tickets.vessel_id and user_id = auth.uid()
    )
  );

-- RLS: Users can insert tickets for vessels they belong to
create policy "Users can insert tickets" on public.tickets
  for insert with check (
    exists (
      select 1 from public.vessel_members
      where vessel_id = tickets.vessel_id and user_id = auth.uid()
    )
  );

-- RLS: Users can update tickets they created (limited fields)
create policy "Users can update own tickets" on public.tickets
  for update using (
    created_by = auth.uid() and
    status = 'new' -- Only allow updates to new tickets
  );

-- RLS: Admins can manage all tickets
create policy "Admins can manage tickets" on public.tickets
  for all using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================================================
-- TICKET COMMENTS TABLE
-- ============================================================================
create table public.ticket_comments (
  id uuid default uuid_generate_v4() primary key,
  ticket_id uuid references public.tickets on delete cascade not null,
  comment text not null,
  created_by uuid references public.profiles on delete set null,
  is_internal boolean default false,
  created_at timestamptz default now() not null
);

-- Enable RLS
alter table public.ticket_comments enable row level security;

-- RLS: Users can read non-internal comments for tickets they can access
create policy "Users can read ticket comments" on public.ticket_comments
  for select using (
    (not is_internal) or
    exists (
      select 1 from public.tickets t
      join public.vessel_members vm on vm.vessel_id = t.vessel_id
      where t.id = ticket_comments.ticket_id and vm.user_id = auth.uid()
    )
  );

-- RLS: Users can insert comments for tickets they can access
create policy "Users can insert ticket comments" on public.ticket_comments
  for insert with check (
    exists (
      select 1 from public.tickets t
      join public.vessel_members vm on vm.vessel_id = t.vessel_id
      where t.id = ticket_comments.ticket_id and vm.user_id = auth.uid()
    )
  );

-- RLS: Admins can manage all comments
create policy "Admins can manage ticket comments" on public.ticket_comments
  for all using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================================================
-- TICKET ATTACHMENTS TABLE
-- ============================================================================
create table public.ticket_attachments (
  id uuid default uuid_generate_v4() primary key,
  ticket_id uuid references public.tickets on delete cascade not null,
  file_path text not null,
  file_name text,
  mime_type text,
  file_size bigint,
  uploaded_by uuid references public.profiles on delete set null,
  created_at timestamptz default now() not null
);

-- Enable RLS
alter table public.ticket_attachments enable row level security;

-- RLS: Users can read attachments for tickets they can access
create policy "Users can read ticket attachments" on public.ticket_attachments
  for select using (
    exists (
      select 1 from public.tickets t
      join public.vessel_members vm on vm.vessel_id = t.vessel_id
      where t.id = ticket_attachments.ticket_id and vm.user_id = auth.uid()
    )
  );

-- RLS: Users can insert attachments for tickets they can access
create policy "Users can insert ticket attachments" on public.ticket_attachments
  for insert with check (
    exists (
      select 1 from public.tickets t
      join public.vessel_members vm on vm.vessel_id = t.vessel_id
      where t.id = ticket_attachments.ticket_id and vm.user_id = auth.uid()
    )
  );

-- RLS: Admins can manage all attachments
create policy "Admins can manage ticket attachments" on public.ticket_attachments
  for all using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================================================
-- READINGS TABLE (Humidity readings, etc.)
-- ============================================================================
create type reading_type as enum ('humidity');

create table public.readings (
  id uuid default uuid_generate_v4() primary key,
  vessel_id uuid references public.vessels on delete cascade not null,
  reading_type reading_type not null,
  value numeric(10, 2) not null,
  recorded_at timestamptz default now() not null,
  notes text,
  created_at timestamptz default now() not null
);

-- Enable RLS
alter table public.readings enable row level security;

-- RLS: Users can read readings for vessels they belong to
create policy "Users can read vessel readings" on public.readings
  for select using (
    exists (
      select 1 from public.vessel_members
      where vessel_id = readings.vessel_id and user_id = auth.uid()
    )
  );

-- RLS: Admins can manage readings
create policy "Admins can manage readings" on public.readings
  for all using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================================

-- Function to automatically update updated_at timestamp
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Apply updated_at trigger to relevant tables
create trigger set_updated_at_profiles
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

create trigger set_updated_at_vessels
  before update on public.vessels
  for each row execute procedure public.handle_updated_at();

create trigger set_updated_at_vessel_members
  before update on public.vessel_members
  for each row execute procedure public.handle_updated_at();

create trigger set_updated_at_vessel_contacts
  before update on public.vessel_contacts
  for each row execute procedure public.handle_updated_at();

create trigger set_updated_at_vessel_owners
  before update on public.vessel_owners
  for each row execute procedure public.handle_updated_at();

create trigger set_updated_at_authorized_contacts
  before update on public.authorized_contacts
  for each row execute procedure public.handle_updated_at();

create trigger set_updated_at_documents
  before update on public.documents
  for each row execute procedure public.handle_updated_at();

create trigger set_updated_at_reports
  before update on public.reports
  for each row execute procedure public.handle_updated_at();

create trigger set_updated_at_tickets
  before update on public.tickets
  for each row execute procedure public.handle_updated_at();

-- Function to sync profile from auth.users
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to create profile when user signs up
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();



