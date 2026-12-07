import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Boat,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  Phone,
  Mail,
  TrendingUp,
  Calendar,
} from 'lucide-react';
import { getDocumentStatus } from '@/lib/portal/types';
import { formatDate } from '@/lib/utils';

interface DashboardWidgetsProps {
  vesselId: string;
}

export async function DashboardWidgets({ vesselId }: DashboardWidgetsProps) {
  const supabase = await createClient();

  // Get vessel
  const { data: vessel } = await supabase
    .from('vessels')
    .select('*')
    .eq('id', vesselId)
    .single();

  if (!vessel) {
    return <div>Vessel not found</div>;
  }

  // Get open tickets
  const { data: tickets } = await supabase
    .from('tickets')
    .select('*')
    .eq('vessel_id', vesselId)
    .in('status', ['new', 'in_review', 'quote_sent', 'approved', 'in_progress'])
    .order('created_at', { ascending: false })
    .limit(3);

  // Get documents (compliance tracking)
  const { data: documents } = await supabase
    .from('documents')
    .select('*')
    .eq('vessel_id', vesselId)
    .order('created_at', { ascending: false });

  const insuranceDoc = documents?.find(
    (d) => d.type === 'insurance_certificate' || d.type === 'insurance_policy_schedule'
  );
  const registrationDoc = documents?.find(
    (d) =>
      d.type === 'registration_ssr' ||
      d.type === 'registration_part_i' ||
      d.type === 'registration_mca'
  );
  const vatDoc = documents?.find((d) => d.type === 'proof_of_vat');

  // Get latest report
  const { data: latestReport } = await supabase
    .from('reports')
    .select('*')
    .eq('vessel_id', vesselId)
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  // Get latest humidity reading
  const { data: latestReading } = await supabase
    .from('readings')
    .select('*')
    .eq('vessel_id', vesselId)
    .eq('reading_type', 'humidity')
    .order('recorded_at', { ascending: false })
    .limit(1)
    .single();

  // Get emergency contacts (top 3 by priority)
  const { data: emergencyContacts } = await supabase
    .from('vessel_contacts')
    .select('*')
    .eq('vessel_id', vesselId)
    .eq('is_emergency', true)
    .order('priority', { ascending: true })
    .limit(3);

  const openTicketsCount = tickets?.length || 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-ink">{vessel.name}</h1>
        <p className="text-slate mt-1">
          {vessel.make} {vessel.model} {vessel.year && `(${vessel.year})`}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Vessel Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Boat className="h-5 w-5 text-gold" />
              Vessel Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-slate">Home Marina</p>
                <p className="font-medium text-ink">{vessel.home_marina || 'Not set'}</p>
                {vessel.berth && <p className="text-sm text-slate">{vessel.berth}</p>}
              </div>
              <div>
                <p className="text-sm text-slate">Overall Health</p>
                <p className="font-medium text-green-600">Good</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Open Tickets */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-gold" />
              Open Tickets
            </CardTitle>
            <CardDescription>{openTicketsCount} open tickets</CardDescription>
          </CardHeader>
          <CardContent>
            {tickets && tickets.length > 0 ? (
              <div className="space-y-2">
                {tickets.map((ticket) => (
                  <Link
                    key={ticket.id}
                    href={`/portal/vessels/${vesselId}/tickets/${ticket.id}`}
                    className="block p-2 rounded-md hover:bg-fog transition-colors"
                  >
                    <p className="text-sm font-medium text-ink">{ticket.title}</p>
                    <p className="text-xs text-slate capitalize">{ticket.status}</p>
                  </Link>
                ))}
                <Button asChild variant="outline" size="sm" className="w-full mt-2">
                  <Link href={`/portal/vessels/${vesselId}/tickets`}>View All Tickets</Link>
                </Button>
              </div>
            ) : (
              <p className="text-sm text-slate">No open tickets</p>
            )}
          </CardContent>
        </Card>

        {/* Compliance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-gold" />
              Compliance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate">Insurance</span>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded ${
                    insuranceDoc && getDocumentStatus(insuranceDoc) === 'valid'
                      ? 'bg-green-100 text-green-700'
                      : insuranceDoc && getDocumentStatus(insuranceDoc) === 'expiring_soon'
                      ? 'bg-yellow-100 text-yellow-700'
                      : insuranceDoc && getDocumentStatus(insuranceDoc) === 'expired'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {insuranceDoc
                    ? getDocumentStatus(insuranceDoc).replace('_', ' ').toUpperCase()
                    : 'MISSING'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate">Registration</span>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded ${
                    registrationDoc && getDocumentStatus(registrationDoc) === 'valid'
                      ? 'bg-green-100 text-green-700'
                      : registrationDoc && getDocumentStatus(registrationDoc) === 'expiring_soon'
                      ? 'bg-yellow-100 text-yellow-700'
                      : registrationDoc && getDocumentStatus(registrationDoc) === 'expired'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {registrationDoc
                    ? getDocumentStatus(registrationDoc).replace('_', ' ').toUpperCase()
                    : 'MISSING'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate">VAT Proof</span>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded ${
                    vatDoc ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {vatDoc ? 'PRESENT' : 'MISSING'}
                </span>
              </div>
              <Button asChild variant="outline" size="sm" className="w-full mt-2">
                <Link href={`/portal/vessels/${vesselId}/documents`}>View Documents</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Latest Humidity Reading */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-gold" />
              Latest Humidity
            </CardTitle>
          </CardHeader>
          <CardContent>
            {latestReading ? (
              <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-ink">{latestReading.value}</span>
                  <span className="text-sm text-slate">%</span>
                </div>
                <p className="text-xs text-slate">
                  Recorded {formatDate(latestReading.recorded_at)}
                </p>
                {latestReading.notes && (
                  <p className="text-xs text-slate mt-1">{latestReading.notes}</p>
                )}
              </div>
            ) : (
              <p className="text-sm text-slate">No readings available</p>
            )}
          </CardContent>
        </Card>

        {/* Latest Report */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-gold" />
              Latest Report
            </CardTitle>
          </CardHeader>
          <CardContent>
            {latestReport ? (
              <div className="space-y-2">
                <p className="text-sm font-medium text-ink">{latestReport.title}</p>
                {latestReport.summary && (
                  <p className="text-xs text-slate line-clamp-2">{latestReport.summary}</p>
                )}
                <p className="text-xs text-slate">
                  {formatDate(latestReport.created_at)}
                </p>
                <Button asChild variant="outline" size="sm" className="w-full mt-2">
                  <Link href={`/portal/vessels/${vesselId}/reports/${latestReport.id}`}>
                    View Report
                  </Link>
                </Button>
              </div>
            ) : (
              <p className="text-sm text-slate">No reports available</p>
            )}
          </CardContent>
        </Card>

        {/* Emergency Contacts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-gold" />
              Emergency Contacts
            </CardTitle>
          </CardHeader>
          <CardContent>
            {emergencyContacts && emergencyContacts.length > 0 ? (
              <div className="space-y-3">
                {emergencyContacts.map((contact) => (
                  <div key={contact.id} className="space-y-1">
                    <p className="text-sm font-medium text-ink">{contact.name}</p>
                    {contact.role_category && (
                      <p className="text-xs text-slate">{contact.role_category}</p>
                    )}
                    <div className="flex gap-2">
                      {contact.phone_primary && (
                        <a
                          href={`tel:${contact.phone_primary}`}
                          className="flex items-center gap-1 text-xs text-gold hover:underline"
                        >
                          <Phone className="h-3 w-3" />
                          Call
                        </a>
                      )}
                      {contact.email && (
                        <a
                          href={`mailto:${contact.email}`}
                          className="flex items-center gap-1 text-xs text-gold hover:underline"
                        >
                          <Mail className="h-3 w-3" />
                          Email
                        </a>
                      )}
                    </div>
                  </div>
                ))}
                <Button asChild variant="outline" size="sm" className="w-full mt-2">
                  <Link href={`/portal/vessels/${vesselId}/contacts`}>View All Contacts</Link>
                </Button>
              </div>
            ) : (
              <p className="text-sm text-slate">No emergency contacts</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}



