'use client';

import { useEffect, useState, useCallback } from 'react';
import { toast } from 'sonner';
import { Check, X } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { Application } from '@/types';

export default function ManageApplicantsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  const loadApplicants = useCallback(async () => {
    try {
      const res = await apiFetch<{ applications: Application[] }>('/api/applications/tutor');
      setApplications(res.applications);
    } catch {
      setApplications([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadApplicants();
  }, [loadApplicants]);

  const updateStatus = async (id: string, status: 'accepted' | 'rejected') => {
    try {
      const res = await apiFetch<{ application: Application; message: string }>(
        `/api/applications/${id}/status`,
        {
          method: 'PATCH',
          body: JSON.stringify({ status }),
        }
      );
      setApplications((prev) => prev.map((a) => (a._id === id ? res.application : a)));
      toast.success(res.message);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Status update failed');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Manage Applicants</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Review student applications and accept or reject enrollments
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">Loading applicants...</div>
        ) : applications.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No student applications received yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">Student</th>
                  <th className="px-5 py-3.5">Tuition</th>
                  <th className="px-5 py-3.5">Schedule &amp; Note</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {applications.map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {app.studentName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {app.studentEmail} • {app.studentPhone}
                      </p>
                    </td>
                    <td className="px-5 py-4 font-medium text-slate-800 dark:text-slate-200">
                      {app.tuitionTitle}
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        {app.preferredSchedule}
                      </p>
                      {app.studentNote && (
                        <p className="mt-0.5 max-w-xs truncate text-xs text-slate-500">
                          {app.studentNote}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4">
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
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => updateStatus(app._id, 'accepted')}
                          disabled={app.status === 'accepted'}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-40 dark:bg-emerald-950/60 dark:text-emerald-300"
                        >
                          <Check className="h-3.5 w-3.5" /> Accept
                        </button>
                        <button
                          onClick={() => updateStatus(app._id, 'rejected')}
                          disabled={app.status === 'rejected'}
                          className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-40 dark:bg-rose-950/60 dark:text-rose-300"
                        >
                          <X className="h-3.5 w-3.5" /> Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
