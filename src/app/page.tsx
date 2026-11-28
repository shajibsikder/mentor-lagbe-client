'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  FlaskConical,
  Globe,
  Search,
  Sigma,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { Tuition } from '@/types';
import { TuitionCard } from '@/components/TuitionCard';

interface CategoryItem {
  name: string;
  count: number;
}

interface HomeStats {
  students: number;
  tutors: number;
  courses: number;
}

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar?: string;
}

const CATEGORY_STYLES: Record<
  string,
  { icon: typeof Sigma; iconBg: string; iconColor: string }
> = {
  Mathematics: {
    icon: Sigma,
    iconBg: 'bg-indigo-100/90 dark:bg-indigo-950/80',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
  },
  Physics: {
    icon: Atom,
    iconBg: 'bg-sky-100/90 dark:bg-sky-950/80',
    iconColor: 'text-sky-600 dark:text-sky-400',
  },
  Chemistry: {
    icon: FlaskConical,
    iconBg: 'bg-emerald-100/90 dark:bg-emerald-950/80',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
  },
  Programming: {
    icon: Code2,
    iconBg: 'bg-amber-100/90 dark:bg-amber-950/80',
    iconColor: 'text-amber-600 dark:text-amber-400',
  },
  English: {
    icon: Globe,
    iconBg: 'bg-rose-100/90 dark:bg-rose-950/80',
    iconColor: 'text-rose-600 dark:text-rose-400',
  },
  Biology: {
    icon: Sparkles,
    iconBg: 'bg-teal-100/90 dark:bg-teal-950/80',
    iconColor: 'text-teal-600 dark:text-teal-400',
  },
  ICT: {
    icon: Code2,
    iconBg: 'bg-purple-100/90 dark:bg-purple-950/80',
    iconColor: 'text-purple-600 dark:text-purple-400',
  },
};

export default function HomePage() {
  const router = useRouter();
  const [featured, setFeatured] = useState<Tuition[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [stats, setStats] = useState<HomeStats>({ students: 0, tutors: 0, courses: 0 });
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [heroSearch, setHeroSearch] = useState('');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [testimonialTransition, setTestimonialTransition] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroSearch.trim();
    router.push(q ? `/tuitions?search=${encodeURIComponent(q)}` : '/tuitions');
  };

  useEffect(() => {
    let cancelled = false;
    async function loadHomeData(retries = 1) {
      try {
        const [featuredRes, summaryRes] = await Promise.all([
          apiFetch<{ tuitions: Tuition[] }>('/api/tuitions/featured'),
          apiFetch<{
            categories: CategoryItem[];
            stats: HomeStats;
            testimonials: TestimonialItem[];
          }>('/api/tuitions/home-summary'),
        ]);
        if (cancelled) return;
        setFeatured(featuredRes.tuitions || []);
        setCategories(summaryRes.categories || []);
        setStats(summaryRes.stats || { students: 0, tutors: 0, courses: 0 });
        setTestimonials(summaryRes.testimonials || []);
        setLoading(false);
      } catch {
        if (retries > 0 && !cancelled) {
          setTimeout(() => loadHomeData(retries - 1), 1500);
        } else if (!cancelled) {
          setLoading(false);
        }
      }
    }
    loadHomeData();
    return () => {
      cancelled = true;
    };
  }, []);

  const shouldSlideTestimonials = testimonials.length > itemsPerPage;

  // Auto-advance testimonial slider
  useEffect(() => {
    if (isTestimonialPaused || !shouldSlideTestimonials) return;
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => prev + 1);
    }, 3500);
    return () => clearInterval(interval);
  }, [isTestimonialPaused, shouldSlideTestimonials]);

  useEffect(() => {
    if (!shouldSlideTestimonials) return;
    if (currentTestimonial >= testimonials.length) {
      const timer = setTimeout(() => {
        setTestimonialTransition(false);
        setCurrentTestimonial(0);
      }, 500);
      return () => clearTimeout(timer);
    } else if (!testimonialTransition) {
      const timer = setTimeout(() => {
        setTestimonialTransition(true);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [currentTestimonial, testimonialTransition, testimonials.length, shouldSlideTestimonials]);

  const extendedTestimonials = shouldSlideTestimonials
    ? [...testimonials, ...testimonials.slice(0, itemsPerPage)]
    : testimonials;

  return (
    <div>
      {/* 1. Hero Banner (Deep Navy Two-Column Layout with Integrated Search) */}
      <section className="relative overflow-hidden bg-[#082f4d] py-14 text-white sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              Smart Tuition &amp; Mentorship Platform for Every Learner
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Connect with verified tutors offering subject-wise batches and 1-on-1 mentorship
              online or at home at the most affordable monthly fee.
            </p>

            {/* Pill Search Bar */}
            <form
              onSubmit={handleHeroSearch}
              className="mt-8 flex max-w-xl items-center rounded-full bg-white p-1.5 shadow-lg"
            >
              <Search className="ml-3.5 h-5 w-5 shrink-0 text-slate-400" />
              <input
                type="text"
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder="Search by subject, class level, or tuition title..."
                className="w-full bg-transparent px-3 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600"
              >
                Search
              </button>
            </form>
          </div>

          {/* Right Illustration Image */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <img
              src="/hero-illustration.png"
              alt="Students learning with Mentor"
              className="h-auto w-full max-w-md object-contain"
            />
          </div>
        </div>
      </section>

      {/* 2. Top Categories (Live from Database — 2 per row on mobile, 4 on desktop) */}
      <section className="border-b border-slate-200/70 bg-[#eef4fa] py-8 sm:py-12 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-32 animate-pulse rounded-xl bg-white/70 dark:bg-slate-800"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
              {categories.slice(0, 4).map((cat) => {
                const style = CATEGORY_STYLES[cat.name] || {
                  icon: BookOpen,
                  iconBg: 'bg-indigo-100/90 dark:bg-indigo-950/80',
                  iconColor: 'text-indigo-600 dark:text-indigo-400',
                };
                const Icon = style.icon;
                return (
                  <Link
                    key={cat.name}
                    href={`/tuitions?subject=${encodeURIComponent(cat.name)}`}
                    className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-4 py-6 text-center shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md sm:px-6 sm:py-7 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500/50"
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-110 sm:h-14 sm:w-14 ${style.iconBg}`}
                    >
                      <Icon className={`h-6 w-6 sm:h-7 sm:w-7 ${style.iconColor}`} />
                    </div>
                    <h3 className="mt-3.5 text-sm font-bold text-slate-900 sm:mt-4 sm:text-base dark:text-white">
                      {cat.name}
                    </h3>
                    <span className="mt-1.5 inline-block rounded-full bg-slate-100 px-3 py-0.5 text-[11px] font-semibold text-slate-600 sm:text-xs dark:bg-slate-800 dark:text-slate-300">
                      {cat.count} {cat.count === 1 ? 'Course' : 'Courses'}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. Dynamic Featured Tuitions (Latest Approved & Active — 2 Clean Rows) */}
      <section className="bg-white py-16 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
            >
              View All Tuitions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div
                  key={i}
                  className="h-72 animate-pulse rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900"
                />
              ))}
            </div>
          ) : featured.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">
              No approved tuitions available right now. Please refresh in a moment.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((t) => (
                <TuitionCard key={t._id} tuition={t} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Platform Stats Row (3 Live Database Cards: Students, Mentors, Courses) */}
      <section className="border-t border-slate-200/60 bg-[#f7f4ee] py-12 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="flex flex-col items-center rounded-2xl border border-white/90 bg-[#eef2f8] px-6 py-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#2b5876] text-white">
                <Users className="h-5 w-5" />
              </div>
              <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {stats.students}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                Students
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Registered students actively learning on MentorLagbe.
              </p>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-white/90 bg-[#fdf6ea] px-6 py-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#f4bd4f] text-white">
                <Award className="h-5 w-5" />
              </div>
              <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {stats.tutors}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                Mentors
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Verified tutors offering online &amp; home mentorship.
              </p>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-white/90 bg-[#eef6f3] px-6 py-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#589a8d] text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <p className="text-3xl font-extrabold text-slate-900 dark:text-white">
                {stats.courses}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                Courses
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Admin-approved tuition courses across key subjects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Flexible Pricing Section */}
      <section className="border-y border-slate-200/70 bg-[#d8ece7] py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
              Flexible Pricing
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Get started for free, upgrade later in our application.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {/* 1. Basic (Free Plan) */}
            <div className="flex flex-col justify-between rounded-xl bg-white p-8 shadow-sm transition hover:shadow-md dark:border dark:border-slate-800 dark:bg-slate-900">
              <div>
                <h3 className="text-center text-lg font-bold uppercase tracking-wider text-slate-800 dark:text-white">
                  Basic
                </h3>
                <div className="mx-auto mt-2 h-1 w-8 rounded bg-sky-500" />
                <div className="mt-6 flex items-baseline justify-center gap-1">
                  <span className="text-xl font-bold text-slate-900 dark:text-white">$</span>
                  <span className="text-4xl font-extrabold text-slate-900 dark:text-white">0</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">USD /Free</span>
                </div>

                <div className="mt-8 space-y-0 text-xs">
                  <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>Browse &amp; filter verified tuitions</span>
                  </div>
                  <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>Apply to tuition batches</span>
                  </div>
                  <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>Post up to 2 tuitions (Free Tutor)</span>
                  </div>
                  <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>Bookmark up to 5 tuitions (Free Student)</span>
                  </div>
                  <div className="flex items-center gap-2.5 py-3 text-slate-400 dark:text-slate-500">
                    <X className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                    <span>Unlimited posts &amp; bookmarks</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                <Link
                  href="/tuitions"
                  className="rounded border border-slate-700 px-7 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-900 hover:text-white dark:border-slate-400 dark:text-slate-200 dark:hover:bg-white dark:hover:text-slate-900"
                >
                  Get Started
                </Link>
              </div>
            </div>

            {/* 2. Pro Student */}
            <div className="flex flex-col justify-between rounded-xl bg-white p-8 shadow-sm transition hover:shadow-md dark:border dark:border-slate-800 dark:bg-slate-900">
              <div>
                <h3 className="text-center text-lg font-bold uppercase tracking-wider text-slate-800 dark:text-white">
                  Pro Student
                </h3>
                <div className="mx-auto mt-2 h-1 w-8 rounded bg-sky-500" />
                <div className="mt-6 flex items-baseline justify-center gap-1">
                  <span className="text-xl font-bold text-slate-900 dark:text-white">$</span>
                  <span className="text-4xl font-extrabold text-slate-900 dark:text-white">10</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">USD /one-time</span>
                </div>

                <div className="mt-8 space-y-0 text-xs">
                  <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>Unlimited tuition bookmarks (Free: 5)</span>
                  </div>
                  <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>Priority booking visibility</span>
                  </div>
                  <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>Pro Student badge on profile</span>
                  </div>
                  <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>Review accepted tuition batches</span>
                  </div>
                  <div className="flex items-center gap-2.5 py-3 text-slate-600 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>One-time Stripe Checkout upgrade</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                <Link
                  href="/pricing"
                  className="rounded border border-slate-700 px-7 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-900 hover:text-white dark:border-slate-400 dark:text-slate-200 dark:hover:bg-white dark:hover:text-slate-900"
                >
                  Upgrade Now
                </Link>
              </div>
            </div>

            {/* 3. Pro Tutor */}
            <div className="flex flex-col justify-between rounded-xl bg-white p-8 shadow-sm transition hover:shadow-md dark:border dark:border-slate-800 dark:bg-slate-900">
              <div>
                <h3 className="text-center text-lg font-bold uppercase tracking-wider text-slate-800 dark:text-white">
                  Pro Tutor
                </h3>
                <div className="mx-auto mt-2 h-1 w-8 rounded bg-sky-500" />
                <div className="mt-6 flex items-baseline justify-center gap-1">
                  <span className="text-xl font-bold text-slate-900 dark:text-white">$</span>
                  <span className="text-4xl font-extrabold text-slate-900 dark:text-white">15</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">USD /one-time</span>
                </div>

                <div className="mt-8 space-y-0 text-xs">
                  <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>Unlimited tuition posts (Free: max 2)</span>
                  </div>
                  <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>Pro Tutor badge on profile</span>
                  </div>
                  <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>Manage student applications (Accept/Reject)</span>
                  </div>
                  <div className="flex items-center gap-2.5 border-b border-slate-100 py-3 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>Priority admin moderation</span>
                  </div>
                  <div className="flex items-center gap-2.5 py-3 text-slate-600 dark:text-slate-300">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>One-time Stripe Checkout upgrade</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                <Link
                  href="/pricing"
                  className="rounded border border-slate-700 px-7 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-900 hover:text-white dark:border-slate-400 dark:text-slate-200 dark:hover:bg-white dark:hover:text-slate-900"
                >
                  Upgrade Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. How MentorLagbe Works */}
      <section
        id="how-it-works"
        className="border-b border-slate-200/70 bg-[#eef2f9] py-16 dark:border-slate-800 dark:bg-slate-900/60"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              How MentorLagbe Works
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              A Simple 3-Step Workflow for Both Students and Tutors
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {/* Step 1 */}
            <div className="flex flex-col items-center rounded-xl border border-slate-100 bg-white px-7 py-9 text-center shadow-md shadow-slate-200/60 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
              <div className="mb-5 flex h-16 w-16 items-center justify-center">
                <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden="true">
                  <rect x="10" y="10" width="44" height="32" rx="4" fill="#E0E7FF" />
                  <rect x="14" y="14" width="36" height="24" rx="2" fill="#FFFFFF" />
                  <rect x="18" y="19" width="18" height="3" rx="1.5" fill="#94A3B8" />
                  <rect x="18" y="25" width="26" height="3" rx="1.5" fill="#CBD5E1" />
                  <circle cx="22" cy="48" r="6" fill="#0F766E" />
                  <path d="M13 58c0-4.4 4-7 9-7s9 2.6 9 7" fill="#14B8A6" />
                  <circle cx="42" cy="48" r="6" fill="#4F46E5" />
                  <path d="M33 58c0-4.4 4-7 9-7s9 2.6 9 7" fill="#6366F1" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Register Your Role
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Sign up as a Student or Tutor in seconds, complete your profile, and unlock your
                personalized role-based dashboard.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center rounded-xl border border-slate-100 bg-white px-7 py-9 text-center shadow-md shadow-slate-200/60 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
              <div className="mb-5 flex h-16 w-16 items-center justify-center">
                <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden="true">
                  <rect x="12" y="10" width="18" height="11" rx="2" fill="#475569" />
                  <rect x="34" y="10" width="18" height="11" rx="2" fill="#0D9488" />
                  <circle cx="18" cy="34" r="6" fill="#F59E0B" />
                  <path d="M10 52c0-5 3.6-8 8-8s8 3 8 8" fill="#0F766E" />
                  <circle cx="46" cy="34" r="6" fill="#F59E0B" />
                  <path d="M38 52c0-5 3.6-8 8-8s8 3 8 8" fill="#3B82F6" />
                  <circle cx="32" cy="37" r="7" fill="#D97706" />
                  <path d="M22 55c0-5.5 4.5-9 10-9s10 3.5 10 9" fill="#64748B" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Search or Post Tuitions
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Students filter verified batches by subject, class, and mode while Tutors publish
                structured tuition listings for admin approval.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center rounded-xl border border-slate-100 bg-white px-7 py-9 text-center shadow-md shadow-slate-200/60 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
              <div className="mb-5 flex h-16 w-16 items-center justify-center">
                <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden="true">
                  <path d="M10 16c8 0 16 2 22 6v28c-6-4-14-6-22-6V16Z" fill="#64748B" />
                  <path d="M54 16c-8 0-16 2-22 6v28c6-4 14-6 22-6V16Z" fill="#475569" />
                  <rect x="15" y="23" width="11" height="2.5" rx="1" fill="#CBD5E1" />
                  <rect x="15" y="29" width="11" height="2.5" rx="1" fill="#CBD5E1" />
                  <rect x="15" y="35" width="11" height="2.5" rx="1" fill="#CBD5E1" />
                  <rect x="39" y="10" width="5" height="26" rx="1.5" fill="#94A3B8" />
                  <rect x="39" y="8" width="5" height="4" rx="1" fill="#EF4444" />
                  <path d="M39 36l2.5 5 2.5-5h-5Z" fill="#334155" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Apply &amp; Start Learning
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Submit your preferred schedule, get accepted by the tutor, and track every lesson
                and review seamlessly from your dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. What Our Students Say (Testimonials) */}
      <section className="bg-slate-50 py-16 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Testimonials Section */}
          <div>
            <div className="mb-10 text-center">
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                What Our Students Say
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Inspiring Stories of Academic Success and Growth
              </p>
            </div>

            {/* Testimonials Carousel (Live from Database) */}
            {loading ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-56 animate-pulse rounded-2xl border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900"
                  />
                ))}
              </div>
            ) : testimonials.length === 0 ? (
              <div className="mx-auto max-w-lg rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
                No student reviews in the database yet.
              </div>
            ) : !shouldSlideTestimonials ? (
              <div className="flex flex-wrap justify-center gap-6 py-2">
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="w-full max-w-md flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-200 hover:shadow-md sm:p-7 dark:border-slate-800 dark:bg-slate-900 flex"
                  >
                    <div>
                      <div className="flex justify-center gap-1 text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < t.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-300 dark:text-slate-600'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="mt-5 text-center text-sm italic leading-relaxed text-slate-600 dark:text-slate-300">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="mt-6 flex items-center gap-3 border-t border-slate-50 pt-4 dark:border-slate-800/60">
                      {t.avatar ? (
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-800"
                        />
                      ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                          {t.name.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0 text-left">
                        <h4 className="truncate text-sm font-bold text-slate-900 dark:text-white">
                          {t.name}
                        </h4>
                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="relative px-2 sm:px-12"
                onMouseEnter={() => setIsTestimonialPaused(true)}
                onMouseLeave={() => setIsTestimonialPaused(false)}
              >
                {/* Left Navigation Arrow */}
                <button
                  type="button"
                  onClick={() => {
                    setTestimonialTransition(true);
                    setCurrentTestimonial((prev) =>
                      prev > 0 ? prev - 1 : testimonials.length - 1
                    );
                  }}
                  className="absolute -left-1 sm:left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:scale-105 hover:bg-slate-50 hover:text-slate-900 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                {/* Slider Track */}
                <div className="overflow-hidden py-2">
                  <div
                    className="flex"
                    style={{
                      transform: `translateX(-${currentTestimonial * (100 / itemsPerPage)}%)`,
                      transition: testimonialTransition ? 'transform 500ms ease-in-out' : 'none',
                    }}
                  >
                    {extendedTestimonials.map((t, idx) => (
                      <div
                        key={`${t.id}-${idx}`}
                        className="shrink-0 px-3"
                        style={{ width: `${100 / itemsPerPage}%` }}
                      >
                        <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-200 hover:shadow-md sm:p-7 dark:border-slate-800 dark:bg-slate-900">
                          <div>
                            <div className="flex justify-center gap-1 text-amber-400">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < t.rating
                                      ? 'fill-amber-400 text-amber-400'
                                      : 'text-slate-300 dark:text-slate-600'
                                  }`}
                                />
                              ))}
                            </div>

                            <p className="mt-5 text-center text-sm italic leading-relaxed text-slate-600 dark:text-slate-300">
                              &ldquo;{t.quote}&rdquo;
                            </p>
                          </div>

                          <div className="mt-6 flex items-center gap-3 border-t border-slate-50 pt-4 dark:border-slate-800/60">
                            {t.avatar ? (
                              <img
                                src={t.avatar}
                                alt={t.name}
                                className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-800"
                              />
                            ) : (
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                                {t.name.charAt(0).toUpperCase()}
                              </div>
                            )}
                            <div className="min-w-0 text-left">
                              <h4 className="truncate text-sm font-bold text-slate-900 dark:text-white">
                                {t.name}
                              </h4>
                              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                                {t.role}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Navigation Arrow */}
                <button
                  type="button"
                  onClick={() => {
                    setTestimonialTransition(true);
                    setCurrentTestimonial((prev) => prev + 1);
                  }}
                  className="absolute -right-1 sm:right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:scale-105 hover:bg-slate-50 hover:text-slate-900 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
