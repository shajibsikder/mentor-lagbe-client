'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Code2,
  FlaskConical,
  Globe,
  Sigma,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { Tuition } from '@/types';
import { TuitionCard } from '@/components/TuitionCard';

export default function HomePage() {
  const [featured, setFeatured] = useState<Tuition[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ tuitions: Tuition[] }>('/api/tuitions/featured')
      .then((res) => setFeatured(res.tuitions))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  const topSubjects = [
    { name: 'Mathematics', count: '120+ Batches', icon: Sigma },
    { name: 'Physics & Chemistry', count: '85+ Batches', icon: FlaskConical },
    { name: 'Programming & ICT', count: '65+ Batches', icon: Code2 },
    { name: 'English & IELTS', count: '95+ Batches', icon: Globe },
  ];

  const testimonials = [
    {
      name: 'Nadia Islam',
      role: 'HSC Student, Dhaka',
      quote:
        'Finding a reliable Higher Math tutor used to take weeks. On MentorLagbe, I applied to a batch in Dhanmondi and started classes within two days.',
    },
    {
      name: 'Tanvir Ahmed',
      role: 'Verified Pro Tutor',
      quote:
        'Managing my tuition batches and reviewing student applications from one dashboard saves me hours every week.',
    },
    {
      name: 'Sadia Afrin',
      role: 'IELTS Candidate',
      quote:
        'The online IELTS mentorship helped me jump from band 6.0 to 7.5 in just eight weeks of structured feedback.',
    },
  ];

  return (
    <div>
      {/* 1. Hero Banner */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-sky-50 py-16 sm:py-20 dark:border-slate-800 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Smart Tuition &amp; Mentorship Platform
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              Find Your Ideal <span className="text-indigo-600 dark:text-indigo-400">Mentor</span> &amp; Master Every Subject
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Connect with verified tutors offering subject-wise batches and 1-on-1 mentorship
              online or at home. Compare monthly fees, schedules, and apply in seconds.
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
                Join as Student or Tutor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dynamic Featured Tuitions (6 Latest Approved & Active) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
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
            Loading approved tuitions... Make sure the backend server is running on port 5000.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((t) => (
              <TuitionCard key={t._id} tuition={t} />
            ))}
          </div>
        )}
      </section>

      {/* 3. Extra Section 1 — How MentorLagbe Works */}
      <section
        id="how-it-works"
        className="border-y border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/40"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              How MentorLagbe Works
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              A transparent, structured workflow for both Students and Tutors
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            {[
              {
                step: '01',
                title: 'Register Your Role',
                desc: 'Create a free Student or Tutor account and complete your profile details.',
              },
              {
                step: '02',
                title: 'Post & Moderate',
                desc: 'Tutors publish subject batches; Admins verify and approve quality listings.',
              },
              {
                step: '03',
                title: 'Search & Apply',
                desc: 'Students filter by subject, class, and mode, then apply with preferred schedules.',
              },
              {
                step: '04',
                title: 'Enroll & Grow',
                desc: 'Tutors review applications, accept students, and start structured learning.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                  {item.step}
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Pricing / Subscription Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Simple Plans for Tutors &amp; Students
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Start free and upgrade anytime with secure Stripe Checkout
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {/* Pro Student Plan */}
          <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <span className="w-fit rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
              For Students
            </span>
            <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Pro Student Plan</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Priority booking &amp; unlimited saved tuitions
            </p>
            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">$10</span>
              <span className="text-sm text-slate-500">/one-time</span>
            </div>
            <ul className="mt-6 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500" /> Unlimited tuition bookmarks (Free: 5)
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500" /> Priority application visibility
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500" /> Verified Pro Student badge
              </li>
            </ul>
            <Link
              href="/pricing"
              className="mt-8 block rounded-xl border border-indigo-600 py-2.5 text-center text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/50"
            >
              Subscribe with Stripe
            </Link>
          </div>

          {/* Pro Tutor Plan */}
          <div className="flex flex-col rounded-2xl border-2 border-indigo-600 bg-white p-7 shadow-md dark:bg-slate-900">
            <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              Most Popular • For Tutors
            </span>
            <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Pro Tutor Plan</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Scale your teaching with unlimited tuition listings
            </p>
            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">$15</span>
              <span className="text-sm text-slate-500">/one-time</span>
            </div>
            <ul className="mt-6 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500" /> Unlimited tuition posts (Free: max 2)
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500" /> Verified Tutor badge on listings
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500" /> Full applicant management tools
              </li>
            </ul>
            <Link
              href="/pricing"
              className="mt-8 block rounded-xl bg-indigo-600 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Subscribe with Stripe
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Extra Section 2 — Top Subjects, Platform Stats & Testimonials */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Subjects */}
          <div className="mb-12">
            <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Popular Subjects &amp; Platform Impact
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {topSubjects.map((subj) => {
                const Icon = subj.icon;
                return (
                  <Link
                    key={subj.name}
                    href={`/tuitions?search=${encodeURIComponent(subj.name.split(' ')[0])}`}
                    className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white">{subj.name}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{subj.count}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Stats Row */}
          <div className="mb-14 grid grid-cols-2 gap-4 rounded-2xl bg-indigo-600 p-8 text-center text-white md:grid-cols-4">
            <div>
              <Users className="mx-auto mb-2 h-6 w-6 text-indigo-200" />
              <p className="text-2xl font-extrabold sm:text-3xl">1,400+</p>
              <p className="text-xs text-indigo-100">Active Students</p>
            </div>
            <div>
              <Award className="mx-auto mb-2 h-6 w-6 text-indigo-200" />
              <p className="text-2xl font-extrabold sm:text-3xl">320+</p>
              <p className="text-xs text-indigo-100">Verified Tutors</p>
            </div>
            <div>
              <Sparkles className="mx-auto mb-2 h-6 w-6 text-indigo-200" />
              <p className="text-2xl font-extrabold sm:text-3xl">450+</p>
              <p className="text-xs text-indigo-100">Approved Batches</p>
            </div>
            <div>
              <Star className="mx-auto mb-2 h-6 w-6 text-indigo-200" />
              <p className="text-2xl font-extrabold sm:text-3xl">4.9 / 5</p>
              <p className="text-xs text-indigo-100">Average Rating</p>
            </div>
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
