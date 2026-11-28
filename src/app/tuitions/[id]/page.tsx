'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import { toast } from 'sonner';
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  CheckCircle2,
  MapPin,
  Monitor,
  ShieldCheck,
  Star,
  User as UserIcon,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { Tuition } from '@/types';

interface TutorSummary {
  name: string;
  email: string;
  image?: string;
  bio?: string;
  plan?: string;
}

export default function TuitionDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { user, refreshUser } = useAuth();

  const [tuition, setTuition] = useState<Tuition | null>(null);
  const [tutor, setTutor] = useState<TutorSummary | null>(null);
  const [loading, setLoading] = useState(true);

  // Application form state
  const [phone, setPhone] = useState('');
  const [schedule, setSchedule] = useState('');
  const [note, setNote] = useState('');
  const [applying, setApplying] = useState(false);

  // Review state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewing, setReviewing] = useState(false);

  const loadDetails = useCallback(async () => {
    try {
      const res = await apiFetch<{ tuition: Tuition; tutor: TutorSummary }>(`/api/tuitions/${id}`);
      setTuition(res.tuition);
      setTutor(res.tutor);
    } catch {
      setTuition(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  const isBookmarked =
    user?.savedTuitions?.some((item) =>
      typeof item === 'string' ? item === id : item._id === id
    ) ?? false;

  const handleBookmark = async () => {
    if (!user) {
      toast.error('Please sign in as a Student to bookmark tuitions');
      return;
    }
    try {
      const res = await apiFetch<{ message: string }>(`/api/tuitions/${id}/bookmark`, {
        method: 'POST',
      });
      toast.success(res.message);
      await refreshUser();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not update bookmark');
    }
  };

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setApplying(true);
    try {
      const res = await apiFetch<{ message: string }>('/api/applications', {
        method: 'POST',
        body: JSON.stringify({
          tuitionId: id,
          studentPhone: phone,
          preferredSchedule: schedule,
          studentNote: note,
        }),
      });
      toast.success(res.message);
      setPhone('');
      setSchedule('');
      setNote('');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to apply');
    } finally {
      setApplying(false);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewing(true);
    try {
      const res = await apiFetch<{ tuition: Tuition; message: string }>(
        `/api/tuitions/${id}/review`,
        {
          method: 'POST',
          body: JSON.stringify({ rating, comment }),
        }
      );
      setTuition(res.tuition);
      setComment('');
      toast.success(res.message);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not submit review');
    } finally {
      setReviewing(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="h-96 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
      </div>
    );
  }

  if (!tuition) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Tuition Not Found</h1>
        <Link
          href="/tuitions"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Browse
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/tuitions"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Browse Tuitions
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="space-y-6 lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <img
              src={tuition.bannerImage}
              alt={tuition.title}
              className="h-64 w-full object-cover sm:h-80"
            />
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                    {tuition.subject}
                  </span>
                  <span className="rounded-md bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {tuition.classLevel}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {tuition.mode === 'Online' ? (
                      <Monitor className="h-3.5 w-3.5" />
                    ) : (
                      <MapPin className="h-3.5 w-3.5" />
                    )}
                    {tuition.mode}
                  </span>
                </div>

                {user?.role === 'student' && (
                  <button
                    onClick={handleBookmark}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      isBookmarked
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                    {isBookmarked ? 'Saved' : 'Bookmark'}
                  </button>
                )}
              </div>

              <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                {tuition.title}
              </h1>

              <div className="mt-4 grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-3 dark:bg-slate-950/60">
                <div>
                  <p className="text-xs text-slate-500">Monthly Fee</p>
                  <p className="font-bold text-slate-900 dark:text-white">৳{tuition.monthlyFee}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Schedule</p>
                  <p className="flex items-center gap-1 font-semibold text-slate-900 dark:text-white">
                    <Calendar className="h-4 w-4 text-indigo-500" /> {tuition.daysPerWeek} days/week
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="font-semibold text-slate-900 dark:text-white">{tuition.location}</p>
                </div>
              </div>

              <div className="mt-6">
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  About This Tuition
                </h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {tuition.description}
                </p>
              </div>
            </div>
          </div>

          {/* Student Reviews & Rating Section */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Student Reviews ({tuition.reviews?.length || 0})
            </h2>

            {tuition.reviews && tuition.reviews.length > 0 ? (
              <div className="mt-4 space-y-4">
                {tuition.reviews.map((rev) => (
                  <div
                    key={rev._id}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {rev.studentName}
                      </p>
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{rev.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-500">No reviews yet.</p>
            )}

            {user?.role === 'student' && (
              <form onSubmit={handleReviewSubmit} className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Leave a Review (Accepted Students Only)
                </h3>
                <div className="mt-3 flex items-center gap-2">
                  <label className="text-xs text-slate-600 dark:text-slate-400">Rating:</label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-sm dark:border-slate-700 dark:bg-slate-950"
                  >
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                    <option value={2}>2 Stars</option>
                    <option value={1}>1 Star</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your learning experience..."
                  className="mt-3 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm outline-none focus:border-indigo-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <button
                  type="submit"
                  disabled={reviewing}
                  className="mt-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700"
                >
                  {reviewing ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Sidebar: Tutor Summary & Role-Restricted Apply Form */}
        <div className="space-y-6">
          {/* Tutor Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Instructor
            </h2>
            <div className="mt-4 flex items-center gap-3">
              {tutor?.image ? (
                <img
                  src={tutor.image}
                  alt={tuition.tutorName}
                  className="h-12 w-12 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                  <UserIcon className="h-6 w-6" />
                </div>
              )}
              <div>
                <p className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                  {tuition.tutorName}
                  {tutor?.plan === 'pro' && (
                    <span title="Verified Pro Tutor">
                      <ShieldCheck className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    </span>
                  )}
                </p>
                <p className="text-xs text-slate-500">{tuition.tutorEmail}</p>
              </div>
            </div>
            {tutor?.bio && (
              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {tutor.bio}
              </p>
            )}
          </div>

          {/* Apply Form (Student Only) */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Apply for Tuition</h2>

            {!user ? (
              <div className="mt-3 space-y-3">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Sign in as a Student to apply for this tuition batch.
                </p>
                <Link
                  href="/sign-in"
                  className="block rounded-xl bg-indigo-600 py-2.5 text-center text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  Sign In to Apply
                </Link>
              </div>
            ) : user.role !== 'student' ? (
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300">
                Only accounts with the <strong>Student</strong> role can apply for tuitions. You are
                currently signed in as <strong>{user.role}</strong>.
              </div>
            ) : (
              <form onSubmit={handleApply} className="mt-4 space-y-3.5">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 1XXX-XXXXXX"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Preferred Schedule
                  </label>
                  <input
                    type="text"
                    required
                    value={schedule}
                    onChange={(e) => setSchedule(e.target.value)}
                    placeholder="e.g. Sun, Tue, Thu — 6:00 PM"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Learning Note (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Mention your current class or learning goals..."
                    className="w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm outline-none focus:border-indigo-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  disabled={applying}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {applying ? 'Submitting...' : 'Apply Now'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
