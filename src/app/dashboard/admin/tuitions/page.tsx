'use client';

import { useEffect, useState, useCallback } from 'react';
import { toast } from 'sonner';
import { Check, X } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { Tuition } from '@/types';

export default function AdminTuitionsPage() {
  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [loading, setLoading] = useState(true);

  const loadTuitions = useCallback(async () => {
    try {
      const res = await apiFetch<{ tuitions: Tuition[] }>('/api/admin/tuitions');
      setTuitions(res.tuitions);
    } catch {
      setTuitions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTuitions();
  }, [loadTuitions]);

  const handleApproval = async (id: string, approvalStatus: 'approved' | 'rejected') => {
    try {
      const res = await apiFetch<{ tuition: Tuition; message: string }>(
        `/api/admin/tuitions/${id}/approval`,
        {
          method: 'PATCH',
          body: JSON.stringify({ approvalStatus }),
        }
      );
      setTuitions((prev) => prev.map((t) => (t._id === id ? res.tuition : t)));
      toast.success(res.message);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Approval update failed');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Tuition Approval Flow
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Approve or reject tuition listings submitted by tutors
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">Loading tuitions...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">Title</th>
                  <th className="px-5 py-3.5">Tutor</th>
                  <th className="px-5 py-3.5">Subject &amp; Fee</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {tuitions.map((t) => (
                  <tr key={t._id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">
                      {t.title}
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-slate-800 dark:text-slate-200">{t.tutorName}</p>
                      <p className="text-xs text-slate-500">{t.tutorEmail}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">
                      {t.subject} • ${t.monthlyFee}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                          t.approvalStatus === 'approved'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                            : t.approvalStatus === 'rejected'
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                            : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                        }`}
                      >
                        {t.approvalStatus}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        {t.approvalStatus !== 'rejected' && (
                          <button
                            onClick={() => handleApproval(t._id, 'approved')}
                            disabled={t.approvalStatus === 'approved'}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-40 dark:bg-emerald-950/60 dark:text-emerald-300"
                          >
                            <Check className="h-3.5 w-3.5" /> Approve
                          </button>
                        )}
                        <button
                          onClick={() => handleApproval(t._id, 'rejected')}
                          disabled={t.approvalStatus === 'rejected'}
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
