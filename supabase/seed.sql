-- ============================================================================
-- SEED DATA FOR ONYX YACHT MANAGEMENT PORTAL
-- ============================================================================
-- NOTE: This seed data assumes you have created users via Supabase Auth UI
-- or API first. The user IDs below are placeholders - replace with actual
-- UUIDs from your auth.users table after creating users.
--
-- To use this seed:
-- 1. Create users via Supabase Auth (Email/Password or invite)
-- 2. Note the user IDs from auth.users
-- 3. Update the UUIDs below (admin_user_id, owner_user_id)
-- 4. Run this script in Supabase SQL Editor
-- ============================================================================

-- SET THESE VARIABLES (replace with actual user IDs from auth.users)
-- \set admin_user_id '00000000-0000-0000-0000-000000000001'
-- \set owner_user_id '00000000-0000-0000-0000-000000000002'

-- For Supabase SQL Editor, use DO block to set variables
do $$
declare
  admin_user_id uuid;
  owner_user_id uuid;
  vessel_id uuid;
  report_id uuid;
  ticket_id uuid;
  doc_id_1 uuid;
  doc_id_2 uuid;
begin
  -- Get or create test users (you should create these via Auth UI first)
  -- For demo purposes, we'll assume they exist
  -- In production, create users via Supabase Auth, then get their IDs
  
  -- Example: If you created users, get their IDs:
  -- select id into admin_user_id from auth.users where email = 'admin@onyxyachtmanagement.com' limit 1;
  -- select id into owner_user_id from auth.users where email = 'owner@example.com' limit 1;
  
  -- For now, we'll use placeholder logic - you'll need to update this
  -- after creating users via Supabase Auth
  
  -- UPDATE PROFILES (assuming users exist)
  -- update public.profiles set role = 'admin' where email = 'admin@onyxyachtmanagement.com';
  -- update public.profiles set role = 'owner' where email = 'owner@example.com';
  
  -- ============================================================================
  -- INSERT VESSEL
  -- ============================================================================
  insert into public.vessels (
    name, make, model, year, loa_ft, beam_ft, draft_ft,
    home_marina, berth, notes
  ) values (
    'Sea Breeze',
    'Princess',
    'V65',
    2020,
    65.5,
    16.5,
    4.5,
    'Premier Marina',
    'Berth A12',
    'Well-maintained vessel with regular servicing.'
  ) returning id into vessel_id;

  -- ============================================================================
  -- INSERT VESSEL MEMBERS (Link users to vessel)
  -- ============================================================================
  -- Assuming admin_user_id and owner_user_id are set
  -- insert into public.vessel_members (vessel_id, user_id, role, can_approve_spend, approval_limit_gbp)
  -- values
  --   (vessel_id, admin_user_id, 'admin', true, 10000),
  --   (vessel_id, owner_user_id, 'owner', true, 5000);

  -- ============================================================================
  -- INSERT VESSEL OWNER
  -- ============================================================================
  insert into public.vessel_owners (
    vessel_id, full_name, phone, email,
    preferred_contact_method, best_time_to_contact, billing_address
  ) values (
    vessel_id,
    'John Smith',
    '+44 7700 900123',
    'john.smith@example.com',
    'email',
    'Weekdays 9am-5pm',
    '123 Harbour View, Southampton, SO14 2AA'
  );

  -- ============================================================================
  -- INSERT AUTHORIZED CONTACTS
  -- ============================================================================
  insert into public.authorized_contacts (
    vessel_id, full_name, role, phone, email
  ) values (
    vessel_id,
    'Jane Smith',
    'Partner',
    '+44 7700 900124',
    'jane.smith@example.com'
  );

  -- ============================================================================
  -- INSERT VESSEL CONTACTS (Emergency & Key Contacts)
  -- ============================================================================
  insert into public.vessel_contacts (
    vessel_id, name, role_category, company, phone_primary, email,
    is_emergency, priority, notes
  ) values
    (vessel_id, 'Marina Office', 'Marina', 'Premier Marina', '+44 23 8070 1234', 'office@premiermarina.com', true, 1, '24/7 emergency contact'),
    (vessel_id, 'Engine Service', 'Mechanical', 'Southampton Marine Engineering', '+44 23 8022 5678', 'service@sme.co.uk', false, 2, 'Call before boarding'),
    (vessel_id, 'Insurance Claims', 'Insurance', 'Marine Insurance Co', '+44 800 123 456', 'claims@marineins.co.uk', true, 1, '24/7 claims hotline');

  -- ============================================================================
  -- INSERT DOCUMENTS (One expiring soon, one valid)
  -- ============================================================================
  insert into public.documents (
    vessel_id, type, title, issuer, issue_date, expiry_date,
    file_path, mime_type, file_size, notes
  ) values
    (
      vessel_id,
      'insurance_certificate',
      'Marine Insurance Certificate 2024',
      'Marine Insurance Co',
      '2024-01-15',
      current_date + interval '20 days', -- Expiring soon
      'documents/sea-breeze/insurance-cert-2024.pdf',
      'application/pdf',
      245760,
      'Annual policy renewal required'
    ),
    (
      vessel_id,
      'registration_ssr',
      'SSR Registration Certificate',
      'UK Registry',
      '2020-05-01',
      null, -- No expiry
      'documents/sea-breeze/ssr-registration.pdf',
      'application/pdf',
      189440,
      'Valid indefinitely'
    ) returning id into doc_id_1;

  -- ============================================================================
  -- INSERT REPORT
  -- ============================================================================
  insert into public.reports (
    vessel_id, title, summary, notes, pdf_path
  ) values (
    vessel_id,
    'Annual Survey Report 2024',
    'Comprehensive annual survey completed. Vessel in excellent condition with minor maintenance recommendations.',
    'Full survey report with photos and recommendations attached.',
    'reports/sea-breeze/annual-survey-2024.pdf'
  ) returning id into report_id;

  -- Insert report photos
  insert into public.report_photos (report_id, photo_path, caption, display_order)
  values
    (report_id, 'reports/sea-breeze/survey-2024-1.jpg', 'Hull condition', 1),
    (report_id, 'reports/sea-breeze/survey-2024-2.jpg', 'Engine room', 2),
    (report_id, 'reports/sea-breeze/survey-2024-3.jpg', 'Interior condition', 3);

  -- ============================================================================
  -- INSERT TICKETS
  -- ============================================================================
  insert into public.tickets (
    vessel_id, category, priority, title, description, status
  ) values
    (
      vessel_id,
      'Maintenance',
      'medium',
      'Engine Service Due',
      'Annual engine service is due. Please schedule service appointment.',
      'new'
    ),
    (
      vessel_id,
      'Repair',
      'high',
      'Generator Fault',
      'Generator failed to start during last use. Needs immediate attention.',
      'in_review'
    ) returning id into ticket_id;

  -- Insert ticket comment
  insert into public.ticket_comments (ticket_id, comment, is_internal)
  values (ticket_id, 'Initial assessment: Battery connection may be loose. Technician scheduled for next week.', false);

  -- ============================================================================
  -- INSERT READING (Humidity)
  -- ============================================================================
  insert into public.readings (
    vessel_id, reading_type, value, recorded_at, notes
  ) values (
    vessel_id,
    'humidity',
    45.5,
    now() - interval '2 hours',
    'Normal range. No action required.'
  );

end $$;

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================
-- Run these to verify seed data (adjust user IDs):
-- 
-- select * from public.vessels;
-- select * from public.vessel_members;
-- select * from public.vessel_contacts order by priority;
-- select * from public.documents;
-- select * from public.reports;
-- select * from public.tickets;
-- select * from public.readings;



