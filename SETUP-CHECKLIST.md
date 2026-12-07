# Portal Setup Checklist

Follow these steps in order to get the Onyx Owner Portal running.

## Step 1: Install Dependencies ⚠️ REQUIRED

```bash
npm install @supabase/supabase-js @supabase/ssr resend
```

**Why:** The portal needs Supabase for auth/database and Resend for email reminders.

---

## Step 2: Set Up Supabase (Database) ⚠️ REQUIRED

### 2.1 Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Fill in:
   - **Name**: Onyx Yacht Management
   - **Database Password**: (save this securely!)
   - **Region**: Choose closest to you
   - **Pricing Plan**: Free tier is fine for development
4. Wait ~2 minutes for project to initialize

### 2.2 Run SQL Schema
1. In Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire contents of `supabase/schema.sql`
4. Paste into SQL Editor
5. Click **Run** (or press Cmd/Ctrl + Enter)
6. ✅ Should see "Success. No rows returned"

**What this does:** Creates all database tables, RLS policies, triggers, and functions.

### 2.3 Get Your Supabase Credentials
1. Go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (looks like: `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon public key** (long string starting with `eyJ...`)
   - **service_role key** (long string - **KEEP SECRET!**)

---

## Step 3: Set Up Storage Buckets ⚠️ REQUIRED

1. In Supabase dashboard, go to **Storage**
2. Create these 4 buckets (click "New bucket" for each):
   - **Bucket name**: `vessels` → **Public bucket**: OFF
   - **Bucket name**: `documents` → **Public bucket**: OFF
   - **Bucket name**: `reports` → **Public bucket**: OFF
   - **Bucket name**: `tickets` → **Public bucket**: OFF

### 3.1 Set Storage Policies
1. Go to **SQL Editor** again
2. Run this SQL (from PORTAL-README.md, Storage Policies section):
   - Copy the storage policies SQL from `PORTAL-README.md`
   - Or run them manually for each bucket:
     - Click on a bucket → **Policies** → **New Policy**
     - Use the policy templates from the README

**For now:** You can test without storage policies, but they're needed for production.

---

## Step 4: Configure Environment Variables ⚠️ REQUIRED

1. Copy `.env.local` (or create it if it doesn't exist)
2. Add these variables:

```env
# Existing (keep these)
NEXT_PUBLIC_SITE_URL=http://localhost:3000
VERCEL_ANALYTICS=1

# Supabase (from Step 2.3)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...your-anon-key
SUPABASE_SERVICE_ROLE_KEY=eyJ...your-service-role-key

# Resend (optional for now, needed for email reminders)
# RESEND_API_KEY=re_xxxxxxxxxxxxx

# Vercel Cron Secret (optional, for securing cron endpoint)
# CRON_SECRET=your-random-secret-here
```

3. Save the file

---

## Step 5: Create Admin User ⚠️ REQUIRED FOR TESTING

### 5.1 Create User via Supabase Auth
1. In Supabase dashboard, go to **Authentication** → **Users**
2. Click **Add user** → **Create new user**
3. Fill in:
   - **Email**: admin@onyxyachtmanagement.com (or your email)
   - **Password**: (create a strong password)
   - **Auto Confirm User**: ✅ Check this
4. Click **Create user**
5. **Copy the User ID** (UUID - looks like `12345678-1234-1234-1234-123456789abc`)

### 5.2 Set User as Admin
1. Go to **SQL Editor**
2. Run this (replace `YOUR_USER_ID` with the UUID from step 5.1):

```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = 'YOUR_USER_ID';
```

3. Click **Run**
4. ✅ Should see "Success. No rows returned" or "UPDATE 1"

---

## Step 6: Test the Portal 🎉

1. Start the dev server:
   ```bash
   npm run dev
   ```

2. Open browser: `http://localhost:3000/portal/login`

3. Log in with:
   - **Email**: (the email you used in Step 5.1)
   - **Password**: (the password you set)

4. ✅ You should see the dashboard (may be empty if no vessels exist yet)

---

## Step 7: (Optional) Create Test Data

### Option A: Quick Test via Supabase Dashboard
1. Go to **Table Editor** → **vessels**
2. Click **Insert row**
3. Fill in:
   - **name**: "Test Vessel"
   - **make**: "Princess"
   - **model**: "V65"
   - **year**: 2020
   - (other fields optional)
4. Click **Save**

5. Go to **vessel_members** table
6. Insert row:
   - **vessel_id**: (copy the vessel ID from step above)
   - **user_id**: (your admin user ID from Step 5.1)
   - **role**: "admin"
   - **can_approve_spend**: true
   - **approval_limit_gbp**: 10000

7. Refresh the portal - you should see your test vessel!

### Option B: Use Seed Data
1. Edit `supabase/seed.sql` and replace placeholder user IDs with your actual user IDs
2. Run it in SQL Editor
3. (More detailed instructions in seed.sql comments)

---

## Step 8: (Optional) Set Up Email Reminders

1. Sign up at [resend.com](https://resend.com)
2. Create an API key
3. Add to `.env.local`:
   ```env
   RESEND_API_KEY=re_xxxxxxxxxxxxx
   ```
4. Configure Vercel Cron (when deploying to Vercel) - see PORTAL-README.md

---

## Troubleshooting

### "Module not found: Can't resolve '@supabase/supabase-js'"
→ Run Step 1: `npm install @supabase/supabase-js @supabase/ssr resend`

### "Invalid API key" or Supabase connection errors
→ Check Step 4: Verify your `.env.local` has correct Supabase URLs/keys

### "User not found" or login fails
→ Check Step 5: Make sure user exists in Supabase Auth and profile has admin role

### Portal loads but shows "No vessels"
→ This is normal! Either create a test vessel (Step 7) or you'll build vessel management UI next

### RLS policies blocking queries
→ Check Step 2.2: Make sure you ran the full `schema.sql` file
→ Verify your user ID matches in `profiles` table

---

## What's Next After Setup?

Once the portal is running, you can:

1. **Create vessel management UI** (admin can create/edit vessels)
2. **Build remaining pages** (documents, tickets, reports, contacts, owners)
3. **Add file uploads** (vessel images, documents, report photos)
4. **Test the full workflow** (create vessel → add documents → create ticket → etc.)

All remaining pages follow the same patterns as the dashboard and vessel profile. See `PORTAL-README.md` for what still needs to be built.



