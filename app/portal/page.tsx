import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { DashboardWidgets } from '@/components/portal/dashboard-widgets';
import { VesselSelector } from '@/components/portal/vessel-selector';

export default async function PortalDashboard({
  searchParams,
}: {
  searchParams: { vessel?: string };
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/portal/login');
  }

  // Get user's profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('id, role')
    .eq('id', user.id)
    .single();

  const isAdmin = profile?.role === 'admin';

  // Get user's vessels (or all if admin)
  let vesselsQuery = supabase
    .from('vessel_members')
    .select('vessel_id, vessels(*)')
    .order('created_at', { ascending: false });

  if (!isAdmin) {
    vesselsQuery = vesselsQuery.eq('user_id', user.id);
  }

  const { data: memberships } = await vesselsQuery;

  const vessels =
    memberships?.map((m: any) => ({
      id: m.vessel_id,
      ...m.vessels,
    })) || [];

  // If user has vessels, require vessel selection
  if (vessels.length > 0) {
    const selectedVesselId = searchParams.vessel || vessels[0].id;

    // Verify user has access to selected vessel (unless admin)
    if (!isAdmin) {
      const hasAccess = vessels.some((v: any) => v.id === selectedVesselId);
      if (!hasAccess) {
        redirect('/portal?vessel=' + vessels[0].id);
      }
    }

    return (
      <div className="space-y-8">
        {vessels.length > 1 && (
          <VesselSelector vessels={vessels} selectedVesselId={selectedVesselId} />
        )}
        <DashboardWidgets vesselId={selectedVesselId} />
      </div>
    );
  }

  // No vessels yet
  return (
    <div className="text-center py-12">
      <h1 className="text-2xl font-bold text-ink mb-4">Welcome to Onyx Owner Portal</h1>
      <p className="text-slate">
        {isAdmin
          ? 'No vessels in the system yet. Create your first vessel to get started.'
          : 'You do not have access to any vessels yet. Please contact Onyx Yacht Management.'}
      </p>
    </div>
  );
}



