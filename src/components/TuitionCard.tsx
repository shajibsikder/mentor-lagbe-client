import Link from 'next/link';
import { GraduationCap, Star } from 'lucide-react';
import { Tuition } from '@/types';

export function TuitionCard({ tuition }: { tuition: Tuition }) {
  const reviewCount = tuition.reviews?.length || 0;
  const avgRating =
    reviewCount > 0
      ? (tuition.reviews!.reduce((sum, r) => sum + r.rating, 0) / reviewCount).toFixed(1)
      : '0.0';

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      {/* Clean Rounded Banner Image */}
      <div className="h-44 w-full shrink-0 overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
        <img
          src={
            tuition.bannerImage ||
            'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80'
          }
          alt={tuition.title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col pt-4">
        {/* Clean Subject & Class Level */}
        <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          <GraduationCap className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">
            {tuition.subject} • {tuition.classLevel}
          </span>
        </div>

        {/* 2-Line Title */}
        <h3 className="mt-2 line-clamp-2 min-h-[2.75rem] text-[15px] font-bold leading-snug text-slate-900 dark:text-white">
          {tuition.title}
        </h3>

        {/* Rating & Tutor */}
        <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-slate-700 dark:text-slate-200">{avgRating}</span>
            <span>({reviewCount})</span>
          </span>
          <span className="truncate text-slate-600 dark:text-slate-300">{tuition.tutorName}</span>
        </div>

        {/* Bottom Price & Outlined Action Button */}
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3.5 mt-4 dark:border-slate-800">
          <div>
            <span className="text-lg font-extrabold text-slate-900 dark:text-white">
              ${tuition.monthlyFee}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">/mo</span>
          </div>
          <Link
            href={`/tuitions/${tuition._id}`}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-emerald-500 hover:bg-emerald-500 hover:text-white dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:bg-emerald-600"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
