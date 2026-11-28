'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { setToken } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

function GoogleCallbackContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { refreshUser } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) {
      toast.error('Google sign-in failed');
      router.replace('/sign-in');
      return;
    }

    setToken(token);
    refreshUser()
      .then(() => {
        toast.success('Signed in with Google!');
        router.replace('/dashboard/student');
      })
      .catch(() => {
        toast.error('Could not verify Google session');
        router.replace('/sign-in');
      });
  }, [searchParams, refreshUser, router]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <p className="text-sm text-slate-600 dark:text-slate-400">Completing Google Sign-In...</p>
    </div>
  );
}

export default function GoogleCallbackPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sm">Loading...</div>}>
      <GoogleCallbackContent />
    </Suspense>
  );
}
