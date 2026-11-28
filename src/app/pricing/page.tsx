'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Check, CreditCard, Sparkles } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';

export default function PricingPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handleSubscribe = async (planType: 'student_pro' | 'tutor_pro') => {
    if (!user) {
      toast.error('Please sign in first to upgrade your plan');
      router.push('/sign-in');
      return;
    }

    setLoadingPlan(planType);
    try {
      const res = await apiFetch<{ url: string }>('/api/payments/create-checkout-session', {
        method: 'POST',
        body: JSON.stringify({ planType }),
      });
      if (res.url) {
        window.location.href = res.url;
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Stripe checkout could not be started');
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
          <Sparkles className="h-3.5 w-3.5" />
          MentorLagbe Pro Plans
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
          Upgrade Your Learning &amp; Teaching Experience
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          One-time upgrade powered by Stripe Checkout
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Pro Student */}
        <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <span className="w-fit rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            Pro Student
          </span>
          <h2 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">Pro Student Plan</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Ideal for active learners applying to multiple batches
          </p>
          <div className="mt-6 flex items-baseline gap-1">
            <span className="text-4xl font-extrabold text-slate-900 dark:text-white">$10</span>
            <span className="text-sm text-slate-500">USD</span>
          </div>
          <ul className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-500" /> Unlimited tuition bookmarks (Free: 5)
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-500" /> Priority booking visibility
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-500" /> Pro Student badge on profile
            </li>
          </ul>
          <button
            disabled={loadingPlan === 'student_pro' || (user?.role === 'student' && user?.plan === 'pro')}
            onClick={() => handleSubscribe('student_pro')}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-600 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50 disabled:opacity-50 dark:text-indigo-400 dark:hover:bg-indigo-950/50"
          >
            <CreditCard className="h-4 w-4" />
            {user?.role === 'student' && user?.plan === 'pro'
              ? 'Already Pro'
              : loadingPlan === 'student_pro'
              ? 'Redirecting to Stripe...'
              : 'Subscribe with Stripe ($10)'}
          </button>
        </div>

        {/* Pro Tutor */}
        <div className="flex flex-col rounded-2xl border-2 border-indigo-600 bg-white p-8 shadow-md dark:bg-slate-900">
          <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
            Pro Tutor
          </span>
          <h2 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">Pro Tutor Plan</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Unlock unlimited tuition posts &amp; verified tutor badge
          </p>
          <div className="mt-6 flex items-baseline gap-1">
            <span className="text-4xl font-extrabold text-slate-900 dark:text-white">$15</span>
            <span className="text-sm text-slate-500">USD</span>
          </div>
          <ul className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-500" /> Unlimited tuition posts (Free: max 2)
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-500" /> Verified Tutor checkmark on listings
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-500" /> Priority admin moderation
            </li>
          </ul>
          <button
            disabled={loadingPlan === 'tutor_pro' || (user?.role === 'tutor' && user?.plan === 'pro')}
            onClick={() => handleSubscribe('tutor_pro')}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
          >
            <CreditCard className="h-4 w-4" />
            {user?.role === 'tutor' && user?.plan === 'pro'
              ? 'Already Pro'
              : loadingPlan === 'tutor_pro'
              ? 'Redirecting to Stripe...'
              : 'Subscribe with Stripe ($15)'}
          </button>
        </div>
      </div>
    </div>
  );
}
