'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Crown, FileText } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';
import { Application } from '@/types';
import { StatCard } from '@/components/StatCard';

export default function StudentDashboardPage() {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ applications: Application[] }>('/api/applications/my')
      .then((res) => setApplications(res.applications))
      .catch(() => setApplications([]))
      .finally(() => setLoading(false));
  }, []);

  const totalApplied = applications.length;
  const acceptedCount = applications.filter((a) => a.status === 'accepted').length;
  const pendingCount = applications.filter((a) => a.status === 'pending').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Student Overview
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Welcome back, {user?.name}
          </p>
        </div>
        <Link
          href="/tuitions"
          className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Browse New Tuitions
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Applied" value={loading ? '...' : totalApplied} icon={FileText} accent="indigo" />
        <StatCard label="Accepted" value={loading ? '...' : acceptedCount} icon={CheckCircle2} accent="emerald" />
        <StatCard label="Pending" value={loading ? '...' : pendingCount} icon={Clock} accent="amber" />
        <StatCard
          label="Current Plan"
          value={(user?.plan || 'free').toUpperCase()}
          icon={Crown}
          accent="sky"
        />
      </div>

      {/* Recent Applications */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Recent Applications
          </h2>
          <Link
            href="/dashboard/student/my-applications"
            className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            View All
          </Link>
        </div>

        {loading ? (
          <div className="h-24 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
        ) : applications.length === 0 ? (
          <p className="text-sm text-slate-500">You haven&apos;t applied to any tuitions yet.</p>
        ) : (
          <div className="space-y-3">
            {applications.slice(0, 4).map((app) => (
              <div
                key={app._id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {app.tuitionTitle}
                  </p>
                  <p className="text-xs text-slate-500">
                    {app.subject} • ${app.monthlyFee}/mo • {app.preferredSchedule}
                  </p>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                    app.status === 'accepted'
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      : app.status === 'rejected'
                      ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                      : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                  }`}
                >
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
