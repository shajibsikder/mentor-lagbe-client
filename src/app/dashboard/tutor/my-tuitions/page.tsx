'use client';

import { useEffect, useState, useCallback } from 'react';
import { toast } from 'sonner';
import { Edit2, Power, Trash2, X } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { Tuition } from '@/types';

export default function MyTuitionsPage() {
  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Tuition | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editFee, setEditFee] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [saving, setSaving] = useState(false);

  const loadTuitions = useCallback(async () => {
    try {
      const res = await apiFetch<{ tuitions: Tuition[] }>('/api/tuitions/tutor/my');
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

  const startEdit = (t: Tuition) => {
    setEditing(t);
    setEditTitle(t.title);
    setEditFee(String(t.monthlyFee));
    setEditLocation(t.location);
  };

  const handleEditSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const res = await apiFetch<{ tuition: Tuition; message: string }>(
        `/api/tuitions/${editing._id}`,
        {
          method: 'PATCH',
          body: JSON.stringify({
            title: editTitle,
            monthlyFee: Number(editFee),
            location: editLocation,
          }),
        }
      );
      setTuitions((prev) => prev.map((t) => (t._id === editing._id ? res.tuition : t)));
      toast.success(res.message);
      setEditing(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (t: Tuition) => {
    try {
      const res = await apiFetch<{ tuition: Tuition; message: string }>(`/api/tuitions/${t._id}`, {
        method: 'PATCH',
        body: JSON.stringify({ isActive: !t.isActive }),
      });
      setTuitions((prev) => prev.map((item) => (item._id === t._id ? res.tuition : item)));
      toast.success(`Tuition marked as ${res.tuition.isActive ? 'Active' : 'Closed'}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not toggle status');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await apiFetch<{ message: string }>(`/api/tuitions/${id}`, {
        method: 'DELETE',
      });
      setTuitions((prev) => prev.filter((t) => t._id !== id));
      toast.success(res.message);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Created Tuitions</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Edit, toggle active status, or delete your tuition listings
        </p>
      </div>

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleEditSave}
            className="w-full max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Edit Tuition</h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Title</label>
              <input
                type="text"
                required
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Monthly Fee (BDT)</label>
              <input
                type="number"
                required
                value={editFee}
                onChange={(e) => setEditFee(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Location</label>
              <input
                type="text"
                required
                value={editLocation}
                onChange={(e) => setEditLocation(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">Loading your tuitions...</div>
        ) : tuitions.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            You have not posted any tuitions yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">Title</th>
                  <th className="px-5 py-3.5">Subject</th>
                  <th className="px-5 py-3.5">Fee</th>
                  <th className="px-5 py-3.5">Admin Status</th>
                  <th className="px-5 py-3.5">Visibility</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {tuitions.map((t) => (
                  <tr key={t._id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">
                      {t.title}
                    </td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{t.subject}</td>
                    <td className="px-5 py-4 font-medium">৳{t.monthlyFee}</td>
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
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          t.isActive
                            ? 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300'
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {t.isActive ? 'Active' : 'Closed'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => startEdit(t)}
                          title="Edit"
                          className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleToggleActive(t)}
                          title="Toggle Active / Closed"
                          className="rounded-lg border border-slate-200 p-1.5 text-indigo-600 hover:bg-indigo-50 dark:border-slate-700 dark:text-indigo-400"
                        >
                          <Power className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(t._id)}
                          title="Delete"
                          className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 dark:border-rose-900/50 dark:text-rose-400"
                        >
                          <Trash2 className="h-4 w-4" />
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
