'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, MapPin, Monitor, Sparkles } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { Tuition } from '@/types';

export default function HomePage() {
  const [featured, setFeatured] = useState<Tuition[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ tuitions: Tuition[] }>('/api/tuitions/featured')
      .then((res) => setFeatured(res.tuitions))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-sky-50 py-16 dark:border-slate-800 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Trusted Tuition & Mentorship Platform
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Find Your Ideal <span className="text-indigo-600 dark:text-indigo-400">Mentor</span> &amp; Master Every Subject
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Connect with verified tutors for online or home tuition across Bangladesh. Browse
              subject-wise batches, compare monthly fees, and apply in seconds.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/tuitions"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                Browse Tuitions
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Join as Tutor or Student
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tuitions Preview (Connected to Express + MongoDB) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Featured Tuitions
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Latest admin-approved batches &amp; 1-on-1 mentorships
            </p>
          </div>
          <Link
            href="/tuitions"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            View All Tuitions
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900"
              />
            ))}
          </div>
        ) : featured.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">
            No approved tuitions available yet. Start the backend server to load seeded tuitions.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((t) => (
              <div
                key={t._id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={t.bannerImage}
                    alt={t.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-indigo-700 shadow-sm dark:bg-slate-900/95 dark:text-indigo-300">
                    {t.mode === 'Online' ? (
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
                      {t.subject}
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.classLevel}
                    </span>
                  </div>

                  <h3 className="line-clamp-2 text-lg font-bold text-slate-900 dark:text-white">
                    {t.title}
                  </h3>

                  <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <BookOpen className="h-3.5 w-3.5 text-indigo-500" />
                    Tutor: <span className="font-medium text-slate-800 dark:text-slate-200">{t.tutorName}</span>
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                    <div>
                      <span className="text-lg font-bold text-slate-900 dark:text-white">
                        ৳{t.monthlyFee}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">/month</span>
                    </div>
                    <Link
                      href={`/tuitions/${t._id}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-t border-slate-200 bg-slate-50 py-14 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              How MentorLagbe Works
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Simple 3-step workflow for both Students and Tutors
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Create Your Account',
                desc: 'Sign up as a Student or Tutor in less than a minute and complete your profile.',
              },
              {
                step: '02',
                title: 'Search or Post Tuitions',
                desc: 'Students filter by subject, class, and mode. Tutors publish verified tuition batches.',
              },
              {
                step: '03',
                title: 'Apply & Start Learning',
                desc: 'Submit your preferred schedule, get accepted by the tutor, and begin your sessions.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Verification Banner */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-indigo-600 p-6 text-white sm:p-8">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" />
            <div>
              <h3 className="text-lg font-bold">Ready to Upgrade to MentorLagbe Pro?</h3>
              <p className="text-sm text-indigo-100">
                Unlock unlimited tuition posts for Tutors ($15) or priority booking for Students ($10).
              </p>
            </div>
          </div>
          <Link
            href="/pricing"
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            View Pro Plans
          </Link>
        </div>
      </section>
    </div>
  );
}
