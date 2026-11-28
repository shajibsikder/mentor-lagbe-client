'use client';

import { useAuth } from '@/context/AuthContext';

export default function StudentDashboardPage() {
  const { user } = useAuth();
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Student Dashboard — Welcome, {user?.name}
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        Role: <span className="font-semibold uppercase">{user?.role}</span> • Plan:{' '}
        <span className="font-semibold uppercase">{user?.plan}</span>
      </p>
      <p className="mt-4 text-xs text-emerald-600 dark:text-emerald-400">
        ✓ Reloading this page keeps you logged in (No redirect to login). Full dashboard widgets coming in Phase 3.
      </p>
    </div>
  );
}
