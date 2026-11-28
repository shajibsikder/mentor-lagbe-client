'use client';

import { useEffect, useState, useCallback } from 'react';
import { toast } from 'sonner';
import { Trash2 } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { Application } from '@/types';

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  const loadApplications = useCallback(async () => {
    try {
      const res = await apiFetch<{ applications: Application[] }>('/api/applications/my');
      setApplications(res.applications);
    } catch {
      setApplications([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const handleCancel = async (id: string) => {
    try {
      const res = await apiFetch<{ message: string }>(`/api/applications/${id}`, {
        method: 'DELETE',
      });
      toast.success(res.message);
      setApplications((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to cancel application');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Applications</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Track the status of your submitted tuition applications
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">Loading applications...</div>
        ) : applications.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No applications found. Browse tuitions to apply!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">Tuition Title</th>
                  <th className="px-5 py-3.5">Tutor Email</th>
                  <th className="px-5 py-3.5">Monthly Fee</th>
                  <th className="px-5 py-3.5">Applied Date</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {applications.map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">
                      {app.tuitionTitle}
                    </td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{app.tutorEmail}</td>
                    <td className="px-5 py-4 font-medium text-slate-900 dark:text-white">
                      ৳{app.monthlyFee}
                    </td>
                    <td className="px-5 py-4 text-slate-500">
                      {new Date(app.appliedAt).toLocaleDateString()}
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
                    <td className="px-5 py-4 text-right">
                      {app.status === 'pending' ? (
                        <button
                          onClick={() => handleCancel(app._id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Cancel
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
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
