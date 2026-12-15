import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Filter, RefreshCw } from 'lucide-react';
import { pageTransition, buttonMotion } from '../../animations/motionVariants';

const mockTransactions = [
  { id: 'TXN_1001', provider: 'paystack', customer: 'Ada O.', book: 'Conversations Over Warm Cups', amountNgn: 7500, status: 'success', at: '2026-04-14 10:22' },
  { id: 'TXN_1002', provider: 'opay', customer: 'Grace M.', book: 'Quiet Strength & Everyday Clarity', amountNgn: 6900, status: 'success', at: '2026-04-14 09:10' },
  { id: 'TXN_1003', provider: 'paystack', customer: 'Daniel K.', book: 'Building Trust Season by Season', amountNgn: 8200, status: 'failed', at: '2026-04-13 18:41' },
  { id: 'TXN_1004', provider: 'paystack', customer: 'Joy E.', book: 'Calm Rhythms & Shared Wellbeing', amountNgn: 7200, status: 'success', at: '2026-04-13 15:05' },
  { id: 'TXN_1005', provider: 'opay', customer: 'Samuel A.', book: 'Listening With Intention', amountNgn: 6800, status: 'pending', at: '2026-04-13 12:30' },
];

function Pill({ children, tone = 'neutral' }) {
  const cls =
    tone === 'success'
      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
      : tone === 'failed'
        ? 'bg-rose-50 text-rose-800 border-rose-200'
        : 'bg-white/70 text-[#301024] border-[#FDB6E2]/60';
  return <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold ${cls}`}>{children}</span>;
}

function SimpleBars({ data }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="mt-4 grid grid-cols-7 gap-2 items-end h-40">
      {data.map((d) => (
        <div key={d.label} className="flex flex-col items-center gap-2">
          <div className="w-full rounded-xl bg-white/60 border border-[#FDB6E2]/60 p-1">
            <div
              className="w-full rounded-lg bg-gradient-to-t from-[#780247] to-[#E90078]"
              style={{ height: `${Math.round((d.value / max) * 120)}px` }}
              title={`${d.label}: ${d.value}`}
            />
          </div>
          <span className="text-[10px] text-[#654558]">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function AdminPayments() {
  const [provider, setProvider] = useState('all');
  const [status, setStatus] = useState('all');

  const filtered = useMemo(() => {
    return mockTransactions.filter((t) => {
      const pOk = provider === 'all' ? true : t.provider === provider;
      const sOk = status === 'all' ? true : t.status === status;
      return pOk && sOk;
    });
  }, [provider, status]);

  const totals = useMemo(() => {
    const success = filtered.filter((t) => t.status === 'success');
    const revenue = success.reduce((sum, t) => sum + (Number(t.amountNgn) || 0), 0);
    return {
      count: filtered.length,
      successCount: success.length,
      revenue,
    };
  }, [filtered]);

  const chart = useMemo(() => {
    // demo weekly bars
    return [
      { label: 'Mon', value: 2 },
      { label: 'Tue', value: 1 },
      { label: 'Wed', value: 3 },
      { label: 'Thu', value: 1 },
      { label: 'Fri', value: 4 },
      { label: 'Sat', value: 2 },
      { label: 'Sun', value: 3 },
    ];
  }, []);

  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit" className="space-y-6">
      <div className="rounded-[2rem] glass-panel p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">Payments</p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#301024]">Analytics & Monitoring</h1>
          <p className="mt-2 text-sm text-[#654558]">Demo UI with mock transactions. Connect Paystack webhooks + server verification to show real data.</p>
        </div>
        <motion.button type="button" {...buttonMotion} className="inline-flex items-center justify-center gap-2 rounded-full bg-white/70 border border-[#FDB6E2]/70 px-5 py-2.5 text-sm font-semibold text-[#780247] hover:bg-white transition-colors">
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          <span>Refresh (demo)</span>
        </motion.button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-3xl glass-panel p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">Filtered revenue</p>
          <p className="mt-2 text-2xl font-bold text-[#301024]">₦{totals.revenue.toLocaleString()}</p>
          <p className="mt-1 text-xs text-[#654558]">Success payments only</p>
        </div>
        <div className="rounded-3xl glass-panel p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">Successful</p>
          <p className="mt-2 text-2xl font-bold text-[#301024]">{totals.successCount}</p>
          <p className="mt-1 text-xs text-[#654558]">In current filter</p>
        </div>
        <div className="rounded-3xl glass-panel p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">Transactions</p>
          <p className="mt-2 text-2xl font-bold text-[#301024]">{totals.count}</p>
          <p className="mt-1 text-xs text-[#654558]">In current filter</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-[2rem] glass-panel p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">Sales (demo)</p>
              <h2 className="mt-2 text-lg font-bold text-[#301024]">Last 7 days</h2>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#780247] to-[#E90078] text-white">
              <CreditCard className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>
          <SimpleBars data={chart} />
        </div>

        <div className="rounded-[2rem] glass-panel p-6 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">Paystack monitoring</p>
          <h2 className="mt-2 text-lg font-bold text-[#301024]">What to connect</h2>
          <ul className="mt-3 space-y-2 text-sm text-[#654558] list-disc pl-5">
            <li>Paystack secret key on your backend only (never in React).</li>
            <li>Webhook endpoint to receive <span className="font-semibold">charge.success</span> events.</li>
            <li>Verify transactions server-side, then grant download access (DB record).</li>
            <li>Show real transactions here by fetching from your backend/admin API.</li>
          </ul>
          <div className="mt-4 rounded-2xl bg-white/60 border border-[#FDB6E2]/60 p-4 text-xs text-[#654558]">
            Tip: store <span className="font-semibold">reference</span>, <span className="font-semibold">amount</span>, <span className="font-semibold">email</span>, <span className="font-semibold">bookId</span>, <span className="font-semibold">status</span>.
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] glass-panel p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
            <p className="text-sm font-semibold text-[#301024]">Transactions (demo)</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <select value={provider} onChange={(e) => setProvider(e.target.value)} className="rounded-full bg-white/70 border border-[#FDB6E2]/70 px-4 py-2 text-xs font-semibold text-[#780247] outline-none">
              <option value="all">All providers</option>
              <option value="paystack">Paystack</option>
              <option value="opay">OPay</option>
            </select>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-full bg-white/70 border border-[#FDB6E2]/70 px-4 py-2 text-xs font-semibold text-[#780247] outline-none">
              <option value="all">All status</option>
              <option value="success">Success</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-[760px] w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-widest text-[#654558]">
              <tr className="border-b border-[#FDB6E2]/60">
                <th className="py-3 pr-4">Ref</th>
                <th className="py-3 pr-4">Provider</th>
                <th className="py-3 pr-4">Customer</th>
                <th className="py-3 pr-4">Book</th>
                <th className="py-3 pr-4">Amount</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 pr-4">Time</th>
              </tr>
            </thead>
            <tbody className="text-[#301024]">
              {filtered.map((t) => (
                <tr key={t.id} className="border-b border-[#FDB6E2]/30">
                  <td className="py-3 pr-4 font-semibold">{t.id}</td>
                  <td className="py-3 pr-4">{t.provider === 'paystack' ? 'Paystack' : 'OPay'}</td>
                  <td className="py-3 pr-4">{t.customer}</td>
                  <td className="py-3 pr-4">{t.book}</td>
                  <td className="py-3 pr-4">₦{Number(t.amountNgn).toLocaleString()}</td>
                  <td className="py-3 pr-4">
                    {t.status === 'success' ? <Pill tone="success">Success</Pill> : t.status === 'failed' ? <Pill tone="failed">Failed</Pill> : <Pill>Pending</Pill>}
                  </td>
                  <td className="py-3 pr-4 text-[#654558]">{t.at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
