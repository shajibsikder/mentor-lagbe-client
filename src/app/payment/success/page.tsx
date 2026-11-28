'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const { user, refreshUser } = useAuth();
  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying');
  const [message, setMessage] = useState('Verifying your Stripe payment...');

  useEffect(() => {
    if (!sessionId) {
      setStatus('error');
      setMessage('Missing Stripe session ID.');
      return;
    }

    apiFetch<{ message: string }>('/api/payments/verify-session', {
      method: 'POST',
      body: JSON.stringify({ sessionId }),
    })
      .then(async (res) => {
        await refreshUser();
        setStatus('success');
        setMessage(res.message || 'Your account has been upgraded to Pro!');
      })
      .catch((err) => {
        setStatus('error');
        setMessage(err instanceof Error ? err.message : 'Payment verification failed.');
      });
  }, [sessionId, refreshUser]);

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-md items-center px-4">
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {status === 'verifying' ? (
          <>
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-indigo-600" />
            <h1 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
              Confirming Payment...
            </h1>
            <p className="mt-2 text-sm text-slate-500">{message}</p>
          </>
        ) : status === 'success' ? (
          <>
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
            <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
              Payment Successful!
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{message}</p>
            <Link
              href={user ? `/dashboard/${user.role}` : '/'}
              className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Go to Dashboard
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-xl font-bold text-rose-600">Verification Issue</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{message}</p>
            <Link
              href="/pricing"
              className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white"
            >
              Back to Pricing
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sm">Loading...</div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
