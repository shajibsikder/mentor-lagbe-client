import Link from 'next/link';
import { XCircle } from 'lucide-react';

export default function PaymentCancelPage() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-md items-center px-4">
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <XCircle className="mx-auto h-14 w-14 text-rose-500" />
        <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
          Payment Cancelled
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Your Stripe checkout was cancelled. No charges were made to your account.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/pricing"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Try Again
          </Link>
          <Link
            href="/"
            className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
