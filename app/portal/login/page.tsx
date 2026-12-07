import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { LoginForm } from '@/components/portal/login-form';

export default async function LoginPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Redirect to dashboard if already logged in
  if (user) {
    redirect('/portal');
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-fog px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-ink">Onyx Owner Portal</h1>
          <p className="mt-2 text-slate">Sign in to access your vessels</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}



