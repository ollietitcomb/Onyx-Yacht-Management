// Portal Type Definitions

export type UserRole = 'admin' | 'owner' | 'skipper' | 'keyholder';
export type TicketStatus =
  | 'new'
  | 'in_review'
  | 'quote_sent'
  | 'approved'
  | 'in_progress'
  | 'completed'
  | 'blocked';
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';
export type DocumentType =
  | 'insurance_certificate'
  | 'insurance_policy_schedule'
  | 'bill_of_sale'
  | 'builders_certificate'
  | 'registration_ssr'
  | 'registration_part_i'
  | 'registration_mca'
  | 'proof_of_vat'
  | 'survey_report'
  | 'service_invoice'
  | 'maintenance_invoice'
  | 'manual'
  | 'warranty'
  | 'other';
export type ReadingType = 'humidity';

export interface Vessel {
  id: string;
  name: string;
  make: string | null;
  model: string | null;
  year: number | null;
  hin_cin: string | null;
  loa_ft: number | null;
  beam_ft: number | null;
  draft_ft: number | null;
  engine_summary: string | null;
  home_marina: string | null;
  berth: string | null;
  hero_image_path: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface VesselMember {
  id: string;
  vessel_id: string;
  user_id: string;
  role: UserRole;
  can_approve_spend: boolean;
  approval_limit_gbp: number | null;
  general_approval_rules: string | null;
  created_at: string;
  updated_at: string;
}

export interface Ticket {
  id: string;
  vessel_id: string;
  category: string | null;
  priority: TicketPriority;
  title: string;
  description: string | null;
  status: TicketStatus;
  created_by: string | null;
  assigned_to: string | null;
  internal_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Document {
  id: string;
  vessel_id: string;
  type: DocumentType;
  title: string;
  issuer: string | null;
  issue_date: string | null;
  expiry_date: string | null;
  remind_offsets_days: number[];
  file_path: string;
  mime_type: string | null;
  file_size: number | null;
  uploaded_by: string | null;
  notes: string | null;
  last_reminded_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Report {
  id: string;
  vessel_id: string;
  title: string;
  summary: string | null;
  notes: string | null;
  pdf_path: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface ReportPhoto {
  id: string;
  report_id: string;
  photo_path: string;
  caption: string | null;
  display_order: number;
  created_at: string;
}

export interface VesselContact {
  id: string;
  vessel_id: string;
  name: string;
  role_category: string | null;
  company: string | null;
  phone_primary: string | null;
  phone_secondary: string | null;
  email: string | null;
  location_coverage: string | null;
  notes: string | null;
  priority: number;
  is_emergency: boolean;
  created_at: string;
  updated_at: string;
}

export interface Reading {
  id: string;
  vessel_id: string;
  reading_type: ReadingType;
  value: number;
  recorded_at: string;
  notes: string | null;
  created_at: string;
}

export type DocumentStatus = 'valid' | 'expiring_soon' | 'expired' | 'no_expiry' | 'missing';

export function getDocumentStatus(document: Document): DocumentStatus {
  if (!document.expiry_date) {
    return 'no_expiry';
  }

  const expiryDate = new Date(document.expiry_date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  expiryDate.setHours(0, 0, 0, 0);

  const daysUntilExpiry = Math.ceil(
    (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (daysUntilExpiry < 0) {
    return 'expired';
  }
  if (daysUntilExpiry <= 30) {
    return 'expiring_soon';
  }
  return 'valid';
}



