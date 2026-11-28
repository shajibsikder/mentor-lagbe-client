'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Bookmark,
  CreditCard,
  FileText,
  LayoutDashboard,
  ListChecks,
  Menu,
  PlusCircle,
  ShieldCheck,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    // Only redirect after auth state finishes loading (prevents redirect on reload!)
    if (!loading && !user) {
      router.replace('/sign-in');
    }
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  if (!user) return null;

  const studentLinks = [
    { href: '/dashboard/student', label: 'Overview', icon: LayoutDashboard },
    { href: '/dashboard/student/my-applications', label: 'My Applications', icon: FileText },
    { href: '/dashboard/student/saved', label: 'Saved Tuitions', icon: Bookmark },
  ];

  const tutorLinks = [
    { href: '/dashboard/tutor', label: 'Overview', icon: LayoutDashboard },
    { href: '/dashboard/tutor/post-tuition', label: 'Post a Tuition', icon: PlusCircle },
    { href: '/dashboard/tutor/my-tuitions', label: 'My Tuitions', icon: ListChecks },
    { href: '/dashboard/tutor/applicants', label: 'Manage Applicants', icon: Users },
  ];

  const adminLinks = [
    { href: '/dashboard/admin', label: 'Overview', icon: LayoutDashboard },
    { href: '/dashboard/admin/users', label: 'User Management', icon: Users },
    { href: '/dashboard/admin/tuitions', label: 'Tuition Approvals', icon: ShieldCheck },
    { href: '/dashboard/admin/transactions', label: 'Transactions', icon: CreditCard },
  ];

  const roleLinks =
    user.role === 'admin' ? adminLinks : user.role === 'tutor' ? tutorLinks : studentLinks;

  const allLinks = [
    ...roleLinks,
    { href: '/dashboard/profile', label: 'Update Profile', icon: UserCog },
  ];

  return (
    <div className="min-h-[calc(100vh-130px)] bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto flex w-full max-w-[1600px]">
        {/* Mobile Sidebar Backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-slate-200 bg-white p-5 transition-transform duration-200 lg:static lg:translate-x-0 dark:border-slate-800 dark:bg-slate-900 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <span className="font-bold text-slate-900 dark:text-white">Dashboard Menu</span>
            <button
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* User Profile Summary */}
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <img
              src={user.image || 'https://i.ibb.co/4pDNDk1/avatar.png'}
              alt={user.name}
              className="h-11 w-11 rounded-full object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                {user.name}
              </p>
              <div className="mt-0.5 flex items-center gap-1.5">
                <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {user.role}
                </span>
                <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  {user.plan}
                </span>
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1.5">
            {allLinks.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          {/* Mobile Top Bar */}
          <div className="mb-5 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-slate-900">
            <button
              onClick={() => setSidebarOpen(true)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"
            >
              <Menu className="h-5 w-5" />
              Menu
            </button>
            <span className="text-xs font-semibold uppercase text-indigo-600 dark:text-indigo-400">
              {user.role} Panel
            </span>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
