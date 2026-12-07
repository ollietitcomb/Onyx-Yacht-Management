# Onyx Yacht Management - Owner Portal

A secure multi-tenant owner portal for Onyx Yacht Management, built with Next.js 14, Supabase, and TypeScript.

## Overview

The Owner Portal provides vessel owners with secure access to:
- **Vessel profiles** with specifications and documentation
- **Reports** (surveys, maintenance, condition reports) with photos
- **Tickets** (maintenance requests, issues) with comments and status tracking
- **Documents** (compliance, certificates) with expiry tracking and reminders
- **Emergency contacts** (24/7 support, key contacts)
- **Owner/customer details** (authorized contacts, approvals)
- **Humidity readings** and vessel health monitoring

## Architecture

- **Frontend**: Next.js 14 App Router, React Server Components, TypeScript
- **Backend**: Supabase (Auth + Postgres + Storage)
- **Security**: Row Level Security (RLS) for multi-tenancy
- **Email**: Resend for document expiry reminders
- **Deployment**: Vercel (with Cron for scheduled tasks)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install @supabase/supabase-js @supabase/ssr resend
```

### 2. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run `supabase/schema.sql` to create all tables and RLS policies
3. (Optional) Run `supabase/seed.sql` to create test data (update user IDs first)
4. Go to Storage and create the following buckets:
   - `vessels` (public: false)
   - `documents` (public: false)
   - `reports` (public: false)
   - `tickets` (public: false)

5. Set up Storage policies (in SQL Editor):
```sql
-- Vessels bucket
CREATE POLICY "Users can view vessel images"
ON storage.objects FOR SELECT
USING (bucket_id = 'vessels' AND (
  EXISTS (
    SELECT 1 FROM public.vessels v
    JOIN public.vessel_members vm ON vm.vessel_id = v.id
    WHERE v.hero_image_path = (storage.foldername(name))[1] || '/' || (storage.foldername(name))[2]
    AND vm.user_id = auth.uid()
  )
  OR EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
));

-- Documents bucket
CREATE POLICY "Users can view documents"
ON storage.objects FOR SELECT
USING (bucket_id = 'documents' AND (
  EXISTS (
    SELECT 1 FROM public.documents d
    JOIN public.vessel_members vm ON vm.vessel_id = d.vessel_id
    WHERE d.file_path = name
    AND vm.user_id = auth.uid()
  )
  OR EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
));

-- Reports bucket
CREATE POLICY "Users can view reports"
ON storage.objects FOR SELECT
USING (bucket_id = 'reports' AND (
  EXISTS (
    SELECT 1 FROM public.reports r
    JOIN public.vessel_members vm ON vm.vessel_id = r.vessel_id
    WHERE r.pdf_path = name OR EXISTS (
      SELECT 1 FROM public.report_photos rp
      WHERE rp.report_id = r.id AND rp.photo_path = name
    )
    AND vm.user_id = auth.uid()
  )
  OR EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
));

-- Tickets bucket
CREATE POLICY "Users can view ticket attachments"
ON storage.objects FOR SELECT
USING (bucket_id = 'tickets' AND (
  EXISTS (
    SELECT 1 FROM public.ticket_attachments ta
    JOIN public.tickets t ON t.id = ta.ticket_id
    JOIN public.vessel_members vm ON vm.vessel_id = t.vessel_id
    WHERE ta.file_path = name
    AND vm.user_id = auth.uid()
  )
  OR EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  )
));
```

6. Get your Supabase credentials:
   - Project URL: `https://your-project.supabase.co`
   - Anon key: Found in Settings > API
   - Service role key: Found in Settings > API (keep secret!)

### 3. Resend Setup (for Email Reminders)

1. Create account at [resend.com](https://resend.com)
2. Create an API key
3. Verify your sending domain (or use Resend's test domain)

### 4. Environment Variables

Create `.env.local` with:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Resend (for document reminders)
RESEND_API_KEY=re_xxxxxxxxxxxxx

# Site URL (for email links)
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Vercel Cron Secret (optional, for securing cron endpoint)
CRON_SECRET=your-random-secret

# Existing vars
NEXT_PUBLIC_SITE_URL=http://localhost:3000
VERCEL_ANALYTICS=1
```

### 5. Create Admin User

1. Go to Supabase Auth > Users
2. Create a new user with email/password
3. Note the user ID
4. In SQL Editor, update the profile:

```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = 'your-user-id-here';
```

### 6. Vercel Cron Setup (for Document Reminders)

Create or update `vercel.json`:

```json
{
  "crons": [
    {
      "path": "/api/cron/document-reminders",
      "schedule": "0 9 * * *"
    }
  ]
}
```

Or configure in Vercel Dashboard:
1. Go to Project Settings > Cron Jobs
2. Add new cron job:
   - Path: `/api/cron/document-reminders`
   - Schedule: `0 9 * * *` (9 AM UTC daily)
   - (Optional) Authorization: Bearer token matching `CRON_SECRET`

## Routes Structure

```
/portal/login                    # Login page
/portal                          # Dashboard (vessel selector + widgets)
/portal/vessels                  # Vessel list (if user has >1 vessel)
/portal/vessels/[vesselId]       # Vessel profile overview
/portal/vessels/[vesselId]/reports
/portal/vessels/[vesselId]/reports/[reportId]
/portal/vessels/[vesselId]/tickets
/portal/vessels/[vesselId]/tickets/new
/portal/vessels/[vesselId]/tickets/[ticketId]
/portal/vessels/[vesselId]/documents
/portal/vessels/[vesselId]/contacts
/portal/vessels/[vesselId]/owners
```

## Features Implemented

### ✅ Core Infrastructure
- Supabase client/server helpers
- Middleware for route protection
- SQL schema with RLS policies
- Portal layout (without header/footer)
- Login page with authentication

### ✅ Dashboard
- Vessel selector (if multiple vessels)
- Vessel status widget
- Open tickets widget
- Compliance widget (Insurance, Registration, VAT)
- Latest humidity reading
- Latest report
- Emergency contacts (top 3)

### ✅ Vessel Profile
- Vessel overview page
- Quick stats (tickets, documents, reports)
- Vessel details display
- Quick links to sections

### ✅ Document Reminders
- Daily cron job endpoint
- Email notifications via Resend
- Duplicate prevention
- Configurable reminder offsets

## Features To Be Completed

The following pages/components need to be built:

### 1. Documents Page (`/portal/vessels/[vesselId]/documents`)
- Document list with status badges (Valid/Expiring/Expired/Missing)
- Filters (expiring in 30 days, expired, by type)
- Upload documents (admin only)
- Preview/download documents
- Compliance checklist widget

### 2. Tickets Pages
- **List** (`/portal/vessels/[vesselId]/tickets`): Filterable ticket list
- **Create** (`/portal/vessels/[vesselId]/tickets/new`): Create ticket form
- **Detail** (`/portal/vessels/[vesselId]/tickets/[ticketId]`): Ticket detail with comments, attachments, status updates

### 3. Reports Pages
- **List** (`/portal/vessels/[vesselId]/reports`): Report list with summaries
- **Detail** (`/portal/vessels/[vesselId]/reports/[reportId]`): Report detail with photos gallery, PDF download

### 4. Contacts Page (`/portal/vessels/[vesselId]/contacts`)
- Emergency & key contacts list
- Filters (emergency vs general)
- Add/edit contacts (admin only)
- Tap-to-call / tap-to-email

### 5. Owners Page (`/portal/vessels/[vesselId]/owners`)
- Owner/customer details
- Authorized contacts list
- Approval settings (can_approve_spend, approval_limit, general_approval_rules)
- Edit owner details (admin only)

### 6. Vessel List Page (`/portal/vessels`)
- Show if user has >1 vessel
- Grid/list of all vessels with quick stats

### 7. Admin Features
- Create/edit vessel profiles
- Upload vessel hero images
- Manage vessel members
- Create/edit reports with photo uploads
- Update ticket statuses
- Upload documents

## Database Schema

See `supabase/schema.sql` for complete schema. Key tables:

- `profiles` - User profiles (extends auth.users)
- `vessels` - Vessel information
- `vessel_members` - Many-to-many: users ↔ vessels (with roles, approvals)
- `vessel_contacts` - Emergency & key contacts
- `vessel_owners` - Primary owner contact info
- `authorized_contacts` - Secondary owners, partners, etc.
- `documents` - Document vault with expiry tracking
- `document_reminders` - Reminder log (prevent duplicates)
- `reports` - Survey/maintenance reports
- `report_photos` - Report photo gallery
- `tickets` - Maintenance requests/issues
- `ticket_comments` - Ticket comments/thread
- `ticket_attachments` - Ticket file attachments
- `readings` - Humidity readings and other sensor data

## Security (RLS Policies)

All tables have Row Level Security enabled:

- **Owners**: Can only SELECT rows where `vessel_id` is in their `vessel_members`
- **Owners**: Can INSERT tickets/comments/documents for their vessels
- **Admins**: Can SELECT/INSERT/UPDATE/DELETE all rows
- **Service Role**: Used for cron jobs (bypasses RLS)

## Storage Buckets

- `vessels/{vesselId}/hero.jpg` - Vessel hero images
- `documents/{vesselId}/{filename}` - Document files
- `reports/{vesselId}/{filename}` - Report PDFs
- `reports/{vesselId}/photos/{filename}` - Report photos
- `tickets/{vesselId}/{ticketId}/{filename}` - Ticket attachments

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deployment

1. Push to GitHub
2. Import project in Vercel
3. Add all environment variables
4. Deploy
5. Configure Vercel Cron job (see above)

## Testing

1. Create admin user via Supabase Auth
2. Update profile role to 'admin'
3. Create owner user via Supabase Auth
4. Create vessel via Supabase dashboard or API
5. Link owner to vessel via `vessel_members` table
6. Log in to portal at `/portal/login`

## Notes

- Portal routes are protected by middleware (`/portal` requires auth)
- Login page is at `/portal/login` (public)
- Portal layout excludes header/footer (separate from marketing site)
- Existing blog/MDX routes are unaffected (portal is isolated)
- All forms use React Hook Form + Zod validation
- UI components use Radix UI patterns
- Styling uses Tailwind utility classes (consistent with marketing site)

## Support

For issues or questions, contact Onyx Yacht Management.



