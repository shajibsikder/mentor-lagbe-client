'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Check, CreditCard, Sparkles, X } from 'lucide-react';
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
    <div className="min-h-screen bg-[#d8ece7] py-14 dark:bg-slate-950 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
            Flexible Pricing
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Get started for free, upgrade later in our application.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {/* 1. Basic Plan */}
          <div className="flex flex-col justify-between rounded-xl bg-white p-8 shadow-sm transition hover:shadow-md dark:border dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h3 className="text-center text-lg font-bold uppercase tracking-wider text-slate-800 dark:text-white">
                Basic
              </h3>
              <div className="mx-auto mt-2 h-1 w-8 rounded bg-sky-500" />
              <div className="mt-6 flex items-baseline justify-center gap-1">
                <span className="text-xl font-bold text-slate-900 dark:text-white">$</span>
                <span className="text-4xl font-extrabold text-slate-900 dark:text-white">0</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">USD /Free</span>
              </div>

              <div className="mt-8 space-y-0 text-xs">
                <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>Browse &amp; filter verified tuitions</span>
                </div>
                <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>Apply to tuition batches</span>
                </div>
                <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>Post up to 2 tuitions (Free Tutor)</span>
                </div>
                <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>Bookmark up to 5 tuitions (Free Student)</span>
                </div>
                <div className="flex items-center gap-2.5 py-3 text-slate-400 dark:text-slate-500">
                  <X className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                  <span>Unlimited posts &amp; bookmarks</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <Link
                href="/tuitions"
                className="rounded border border-slate-700 px-7 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-900 hover:text-white dark:border-slate-400 dark:text-slate-200 dark:hover:bg-white dark:hover:text-slate-900"
              >
                Get Started
              </Link>
            </div>
          </div>

          {/* 2. Pro Student */}
          <div className="flex flex-col justify-between rounded-xl bg-white p-8 shadow-sm transition hover:shadow-md dark:border dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h3 className="text-center text-lg font-bold uppercase tracking-wider text-slate-800 dark:text-white">
                Pro Student
              </h3>
              <div className="mx-auto mt-2 h-1 w-8 rounded bg-sky-500" />
              <div className="mt-6 flex items-baseline justify-center gap-1">
                <span className="text-xl font-bold text-slate-900 dark:text-white">$</span>
                <span className="text-4xl font-extrabold text-slate-900 dark:text-white">10</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">USD /one-time</span>
              </div>

              <div className="mt-8 space-y-0 text-xs">
                <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>Unlimited tuition bookmarks (Free: 5)</span>
                </div>
                <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>Priority booking visibility</span>
                </div>
                <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>Pro Student badge on profile</span>
                </div>
                <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>Review accepted tuition batches</span>
                </div>
                <div className="flex items-center gap-2.5 py-3 text-slate-600 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>One-time Stripe Checkout upgrade</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                disabled={loadingPlan === 'student_pro' || (user?.role === 'student' && user?.plan === 'pro')}
                onClick={() => handleSubscribe('student_pro')}
                className="rounded border border-slate-700 px-7 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-900 hover:text-white disabled:opacity-50 dark:border-slate-400 dark:text-slate-200 dark:hover:bg-white dark:hover:text-slate-900"
              >
                {user?.role === 'student' && user?.plan === 'pro'
                  ? 'Active Plan'
                  : loadingPlan === 'student_pro'
                  ? 'Redirecting...'
                  : 'Upgrade Now'}
              </button>
            </div>
          </div>

          {/* 3. Pro Tutor */}
          <div className="flex flex-col justify-between rounded-xl bg-white p-8 shadow-sm transition hover:shadow-md dark:border dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h3 className="text-center text-lg font-bold uppercase tracking-wider text-slate-800 dark:text-white">
                Pro Tutor
              </h3>
              <div className="mx-auto mt-2 h-1 w-8 rounded bg-sky-500" />
              <div className="mt-6 flex items-baseline justify-center gap-1">
                <span className="text-xl font-bold text-slate-900 dark:text-white">$</span>
                <span className="text-4xl font-extrabold text-slate-900 dark:text-white">15</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">USD /one-time</span>
              </div>

              <div className="mt-8 space-y-0 text-xs">
                <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>Unlimited tuition posts (Free: max 2)</span>
                </div>
                <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>Pro Tutor badge on profile</span>
                </div>
                <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>Manage student applications (Accept/Reject)</span>
                </div>
                <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>Priority admin moderation</span>
                </div>
                <div className="flex items-center gap-2.5 py-3 text-slate-600 dark:text-slate-300">
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>One-time Stripe Checkout upgrade</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                disabled={loadingPlan === 'tutor_pro' || (user?.role === 'tutor' && user?.plan === 'pro')}
                onClick={() => handleSubscribe('tutor_pro')}
                className="rounded border border-slate-700 px-7 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-900 hover:text-white disabled:opacity-50 dark:border-slate-400 dark:text-slate-200 dark:hover:bg-white dark:hover:text-slate-900"
              >
                {user?.role === 'tutor' && user?.plan === 'pro'
                  ? 'Active Plan'
                  : loadingPlan === 'tutor_pro'
                  ? 'Redirecting...'
                  : 'Upgrade Now'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
