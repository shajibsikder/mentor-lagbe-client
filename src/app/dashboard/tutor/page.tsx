'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Crown, PlusCircle, Users } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';
import { Application, Tuition } from '@/types';
import { StatCard } from '@/components/StatCard';

export default function TutorDashboardPage() {
  const { user } = useAuth();
  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [applicants, setApplicants] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiFetch<{ tuitions: Tuition[] }>('/api/tuitions/tutor/my'),
      apiFetch<{ applications: Application[] }>('/api/applications/tutor'),
    ])
      .then(([tRes, aRes]) => {
        setTuitions(tRes.tuitions);
        setApplicants(aRes.applications);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const activeApproved = tuitions.filter(
    (t) => t.approvalStatus === 'approved' && t.isActive
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Tutor Overview</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Welcome back, {user?.name}
          </p>
        </div>
        <Link
          href="/dashboard/tutor/post-tuition"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <PlusCircle className="h-4 w-4" />
          Post New Tuition
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Posted"
          value={loading ? '...' : tuitions.length}
          icon={BookOpen}
          accent="indigo"
        />
        <StatCard
          label="Active & Approved"
          value={loading ? '...' : activeApproved}
          icon={CheckCircle2}
          accent="emerald"
        />
        <StatCard
          label="Total Applicants"
          value={loading ? '...' : applicants.length}
          icon={Users}
          accent="amber"
        />
        <StatCard
          label="Current Plan"
          value={(user?.plan || 'free').toUpperCase()}
          icon={Crown}
          accent="sky"
        />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
          Quick Tutor Tips
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-400">
          <li>Free plan tutors can post up to 2 tuition batches; upgrade to Pro ($15) for unlimited posts.</li>
          <li>Newly created tuitions require Admin approval before appearing on Browse Tuitions.</li>
          <li>Review incoming student applications promptly under &ldquo;Manage Applicants&rdquo;.</li>
        </ul>
      </div>
    </div>
  );
}
