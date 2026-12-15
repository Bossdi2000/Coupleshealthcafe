import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail } from 'lucide-react';
import { pageTransition, buttonMotion } from '../../animations/motionVariants';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    setError('');
    // Demo-only auth (client-side). Replace with real auth later.
    if (!email.trim() || !password.trim()) {
      setError('Enter email and password.');
      return;
    }
    try {
      localStorage.setItem('chc_admin_authed', '1');
    } catch {
      // ignore
    }
    navigate('/admin');
  };

  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit" className="pt-28 pb-16 px-4">
      <div className="mx-auto max-w-md rounded-[2rem] glass-panel p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">Admin Access</p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#301024]">Sign in</h1>
        <p className="mt-2 text-sm text-[#654558]">Demo login (client-side). We’ll connect real auth later.</p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#780247]" htmlFor="admin-email">Email</label>
            <div className="mt-1 flex items-center gap-2 rounded-2xl bg-white/70 border border-[#FDB6E2]/70 px-4 py-3">
              <Mail className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
              <input
                id="admin-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent text-sm text-[#301024] outline-none"
                placeholder="admin@coupleshealthcafe.com"
                autoComplete="email"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#780247]" htmlFor="admin-password">Password</label>
            <div className="mt-1 flex items-center gap-2 rounded-2xl bg-white/70 border border-[#FDB6E2]/70 px-4 py-3">
              <Lock className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent text-sm text-[#301024] outline-none"
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>
          </div>

          {error ? (
            <p className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-2xl px-4 py-3">{error}</p>
          ) : null}

          <motion.button
            type="submit"
            {...buttonMotion}
            className="w-full inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-6 py-3.5 text-sm font-semibold text-white shadow-md"
          >
            Continue
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}
