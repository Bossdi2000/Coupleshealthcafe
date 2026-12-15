import { motion } from 'framer-motion';
import { BookOpen, CreditCard, TrendingUp, Users } from 'lucide-react';
import { pageTransition } from '../../animations/motionVariants';
import { books } from '../../data/books';

const mock = {
  revenueCents: 2450000, // NGN demo
  salesToday: 12,
  activeBooks: books.length,
  visitorsToday: 184,
};

function StatCard({ icon: Icon, label, value, hint }) {
  return (
    <div className="rounded-3xl glass-panel p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">{label}</p>
          <p className="mt-2 text-2xl sm:text-3xl font-bold text-[#301024]">{value}</p>
          {hint ? <p className="mt-2 text-xs text-[#654558]">{hint}</p> : null}
        </div>
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#780247] to-[#E90078] text-white shadow-sm">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const revenueNgn = (mock.revenueCents / 100).toLocaleString();

  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit" className="space-y-6">
      <div className="rounded-[2rem] glass-panel p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">Overview</p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#301024]">Dashboard</h1>
        <p className="mt-2 text-sm text-[#654558]">Quick snapshot of store activity (demo data until Paystack webhooks are connected).</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={CreditCard} label="Revenue (demo)" value={`₦${revenueNgn}`} hint="From mock transactions" />
        <StatCard icon={TrendingUp} label="Sales today (demo)" value={String(mock.salesToday)} hint="Confirmed payments" />
        <StatCard icon={BookOpen} label="Books in catalog" value={String(mock.activeBooks)} hint="From src/data/books.js" />
        <StatCard icon={Users} label="Visitors today (demo)" value={String(mock.visitorsToday)} hint="Connect analytics later" />
      </div>

      <div className="rounded-[2rem] glass-panel p-6 sm:p-8">
        <h2 className="text-lg font-bold text-[#301024]">Next steps</h2>
        <ul className="mt-3 space-y-2 text-sm text-[#654558] list-disc pl-5">
          <li>Connect Paystack keys + webhook to populate real payments and revenue.</li>
          <li>Replace demo login with real auth (Supabase/Firebase/Auth provider).</li>
          <li>Move books data to a database so “Books” admin edits persist for all users.</li>
        </ul>
      </div>
    </motion.div>
  );
}
