'use client';

import { useAuth } from '@/context/AuthContext';
import { TuitionCard } from '@/components/TuitionCard';
import { Tuition } from '@/types';

export default function SavedTuitionsPage() {
  const { user } = useAuth();
  const saved = (user?.savedTuitions || []).filter(
    (item): item is Tuition => typeof item === 'object' && item !== null && '_id' in item
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Saved Tuitions</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Your bookmarked tuition batches (Free: up to 5 • Pro: unlimited)
        </p>
      </div>

      {saved.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">
          You have no saved tuitions yet. Click &ldquo;Bookmark&rdquo; on any tuition details page.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((tuition) => (
            <TuitionCard key={tuition._id} tuition={tuition} />
          ))}
        </div>
      )}
    </div>
  );
}
