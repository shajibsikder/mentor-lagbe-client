'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CheckCircle2, DollarSign, GraduationCap, Users } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { StatCard } from '@/components/StatCard';

interface AdminStats {
  totalUsers: number;
  totalTutors: number;
  pendingTuitions: number;
  approvedTuitions: number;
  totalRevenue: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<AdminStats>('/api/admin/stats')
      .then(setStats)
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Overview</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Platform-wide users, tuition moderation, and Stripe revenue summary
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Users"
          value={loading ? '...' : stats?.totalUsers ?? 0}
          icon={Users}
          accent="indigo"
        />
        <StatCard
          label="Total Tutors"
          value={loading ? '...' : stats?.totalTutors ?? 0}
          icon={GraduationCap}
          accent="sky"
        />
        <StatCard
          label="Pending / Approved"
          value={loading ? '...' : `${stats?.pendingTuitions ?? 0} / ${stats?.approvedTuitions ?? 0}`}
          icon={CheckCircle2}
          accent="amber"
        />
        <StatCard
          label="Stripe Revenue"
          value={loading ? '...' : `$${stats?.totalRevenue ?? 0}`}
          icon={DollarSign}
          accent="emerald"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Link
          href="/dashboard/admin/tuitions"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="font-bold text-slate-900 dark:text-white">Moderate Tuitions</h2>
          <p className="mt-1 text-xs text-slate-500">
            Approve or reject newly submitted tutor listings.
          </p>
        </Link>
        <Link
          href="/dashboard/admin/users"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="font-bold text-slate-900 dark:text-white">Manage Users</h2>
          <p className="mt-1 text-xs text-slate-500">
            View all accounts and update user roles.
          </p>
        </Link>
        <Link
          href="/dashboard/admin/transactions"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="font-bold text-slate-900 dark:text-white">Stripe Transactions</h2>
          <p className="mt-1 text-xs text-slate-500">
            Inspect all Pro Plan subscription payments.
          </p>
        </Link>
      </div>
    </div>
  );
}
