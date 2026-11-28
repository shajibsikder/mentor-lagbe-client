import Link from 'next/link';
import { BookOpen, Calendar, MapPin, Monitor, Star } from 'lucide-react';
import { Tuition } from '@/types';

export function TuitionCard({ tuition }: { tuition: Tuition }) {
  const avgRating =
    tuition.reviews && tuition.reviews.length > 0
      ? (
          tuition.reviews.reduce((sum, r) => sum + r.rating, 0) / tuition.reviews.length
        ).toFixed(1)
      : null;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="relative h-44 w-full shrink-0 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={tuition.bannerImage || 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80'}
          alt={tuition.title}
          className="h-full w-full object-cover"
        />
        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-indigo-700 shadow-sm dark:bg-slate-900/95 dark:text-indigo-300">
          {tuition.mode === 'Online' ? (
            <span className="inline-flex items-center gap-1">
              <Monitor className="h-3 w-3" /> Online
            </span>
          ) : (
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" /> Offline
            </span>
          )}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="rounded-md bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
            {tuition.subject}
          </span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {tuition.classLevel}
          </span>
        </div>

        <h3 className="line-clamp-2 min-h-[3.25rem] text-lg font-bold leading-snug text-slate-900 dark:text-white">
          {tuition.title}
        </h3>

        <div className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-400">
          <p className="flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
            <span className="truncate">
              Tutor: <span className="font-medium text-slate-800 dark:text-slate-200">{tuition.tutorName}</span>
            </span>
          </p>
          <p className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
            <span>{tuition.daysPerWeek} days/week • {tuition.location}</span>
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
          <div>
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              ৳{tuition.monthlyFee}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">/mo</span>
            {avgRating && (
              <span className="ml-2 inline-flex items-center gap-0.5 text-xs font-medium text-amber-500">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {avgRating}
              </span>
            )}
          </div>
          <Link
            href={`/tuitions/${tuition._id}`}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
