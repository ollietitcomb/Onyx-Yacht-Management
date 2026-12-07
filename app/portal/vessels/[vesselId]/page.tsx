import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { createClient } from '@/lib/supabase/server';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate } from '@/lib/utils';
import {
  FileText,
  Ticket,
  Users,
  FileCheck,
  Phone,
  ArrowLeft,
  Edit,
} from 'lucide-react';

export default async function VesselProfilePage({
  params,
}: {
  params: { vesselId: string };
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/portal/login');
  }

  // Get user's role
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  const isAdmin = profile?.role === 'admin';

  // Check user has access to vessel (unless admin)
  if (!isAdmin) {
    const { data: membership } = await supabase
      .from('vessel_members')
      .select('id')
      .eq('vessel_id', params.vesselId)
      .eq('user_id', user.id)
      .single();

    if (!membership) {
      redirect('/portal');
    }
  }

  // Get vessel
  const { data: vessel } = await supabase
    .from('vessels')
    .select('*')
    .eq('id', params.vesselId)
    .single();

  if (!vessel) {
    notFound();
  }

  // Get quick stats
  const { count: ticketsCount } = await supabase
    .from('tickets')
    .select('*', { count: 'exact', head: true })
    .eq('vessel_id', params.vesselId)
    .in('status', ['new', 'in_review', 'quote_sent', 'approved', 'in_progress']);

  const { count: documentsCount } = await supabase
    .from('documents')
    .select('*', { count: 'exact', head: true })
    .eq('vessel_id', params.vesselId);

  const { count: reportsCount } = await supabase
    .from('reports')
    .select('*', { count: 'exact', head: true })
    .eq('vessel_id', params.vesselId);

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <Link
            href="/portal"
            className="inline-flex items-center gap-2 text-sm text-slate hover:text-ink mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-ink">{vessel.name}</h1>
          <p className="text-slate mt-1">
            {vessel.make} {vessel.model} {vessel.year && `(${vessel.year})`}
          </p>
        </div>
        {isAdmin && (
          <Button variant="outline" size="sm">
            <Edit className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
        )}
      </div>

      {/* Hero Image */}
      {vessel.hero_image_path && (
        <div className="relative h-64 w-full overflow-hidden rounded-lg">
          <Image
            src={vessel.hero_image_path}
            alt={vessel.name}
            fill
            className="object-cover"
          />
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Ticket className="h-5 w-5 text-gold" />
              Open Tickets
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-ink">{ticketsCount || 0}</p>
            <Link
              href={`/portal/vessels/${params.vesselId}/tickets`}
              className="text-sm text-gold hover:underline mt-2 inline-block"
            >
              View All →
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileCheck className="h-5 w-5 text-gold" />
              Documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-ink">{documentsCount || 0}</p>
            <Link
              href={`/portal/vessels/${params.vesselId}/documents`}
              className="text-sm text-gold hover:underline mt-2 inline-block"
            >
              View All →
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-gold" />
              Reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-ink">{reportsCount || 0}</p>
            <Link
              href={`/portal/vessels/${params.vesselId}/reports`}
              className="text-sm text-gold hover:underline mt-2 inline-block"
            >
              View All →
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Vessel Details */}
      <Card>
        <CardHeader>
          <CardTitle>Vessel Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm text-slate mb-1">Home Marina</p>
              <p className="font-medium text-ink">{vessel.home_marina || 'Not set'}</p>
            </div>
            {vessel.berth && (
              <div>
                <p className="text-sm text-slate mb-1">Berth</p>
                <p className="font-medium text-ink">{vessel.berth}</p>
              </div>
            )}
            {vessel.hin_cin && (
              <div>
                <p className="text-sm text-slate mb-1">HIN/CIN</p>
                <p className="font-medium text-ink">{vessel.hin_cin}</p>
              </div>
            )}
            {vessel.loa_ft && (
              <div>
                <p className="text-sm text-slate mb-1">LOA (ft)</p>
                <p className="font-medium text-ink">{vessel.loa_ft}</p>
              </div>
            )}
            {vessel.beam_ft && (
              <div>
                <p className="text-sm text-slate mb-1">Beam (ft)</p>
                <p className="font-medium text-ink">{vessel.beam_ft}</p>
              </div>
            )}
            {vessel.draft_ft && (
              <div>
                <p className="text-sm text-slate mb-1">Draft (ft)</p>
                <p className="font-medium text-ink">{vessel.draft_ft}</p>
              </div>
            )}
            {vessel.engine_summary && (
              <div className="md:col-span-2">
                <p className="text-sm text-slate mb-1">Engine Summary</p>
                <p className="font-medium text-ink">{vessel.engine_summary}</p>
              </div>
            )}
            {vessel.notes && (
              <div className="md:col-span-2">
                <p className="text-sm text-slate mb-1">Notes</p>
                <p className="text-ink">{vessel.notes}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Button asChild variant="outline" className="justify-start">
          <Link href={`/portal/vessels/${params.vesselId}/tickets`}>
            <Ticket className="h-4 w-4 mr-2" />
            Tickets
          </Link>
        </Button>
        <Button asChild variant="outline" className="justify-start">
          <Link href={`/portal/vessels/${params.vesselId}/documents`}>
            <FileCheck className="h-4 w-4 mr-2" />
            Documents
          </Link>
        </Button>
        <Button asChild variant="outline" className="justify-start">
          <Link href={`/portal/vessels/${params.vesselId}/reports`}>
            <FileText className="h-4 w-4 mr-2" />
            Reports
          </Link>
        </Button>
        <Button asChild variant="outline" className="justify-start">
          <Link href={`/portal/vessels/${params.vesselId}/contacts`}>
            <Phone className="h-4 w-4 mr-2" />
            Contacts
          </Link>
        </Button>
      </div>
    </div>
  );
}



