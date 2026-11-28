'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import { Payment } from '@/types';

export default function AdminTransactionsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ payments: Payment[] }>('/api/admin/transactions')
      .then((res) => setPayments(res.payments))
      .catch(() => setPayments([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Stripe Transactions
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          All subscription payment records from the payments collection
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">Loading transactions...</div>
        ) : payments.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No transactions recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">User</th>
                  <th className="px-5 py-3.5">Role</th>
                  <th className="px-5 py-3.5">Plan</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Transaction ID</th>
                  <th className="px-5 py-3.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {payments.map((p) => (
                  <tr key={p._id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900 dark:text-white">{p.userName}</p>
                      <p className="text-xs text-slate-500">{p.userEmail}</p>
                    </td>
                    <td className="px-5 py-4 capitalize text-slate-700 dark:text-slate-300">
                      {p.userRole}
                    </td>
                    <td className="px-5 py-4 font-medium text-indigo-600 dark:text-indigo-400">
                      {p.planName}
                    </td>
                    <td className="px-5 py-4 font-bold text-emerald-600 dark:text-emerald-400">
                      ${p.amount} {p.currency}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-slate-500">
                      {p.transactionId}
                    </td>
                    <td className="px-5 py-4 text-slate-500">
                      {new Date(p.paidAt).toLocaleDateString()}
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
