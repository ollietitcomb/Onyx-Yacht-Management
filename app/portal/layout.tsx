import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { PortalNav } from '@/components/portal/portal-nav';

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Redirect to login if not authenticated (middleware should handle this, but extra safety)
  if (!user) {
    redirect('/portal/login');
  }

  return (
    <div className="min-h-screen bg-fog">
      <PortalNav />
      <main className="container-custom py-8">{children}</main>
    </div>
  );
}



