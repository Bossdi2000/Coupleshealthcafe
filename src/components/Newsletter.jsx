import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, Mail, Send } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buttonMotion, sectionReveal } from '../animations/motionVariants';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | submitting | success | preview | error
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setStatus('error');
      setFeedback('Please enter your email address.');
      return;
    }

    if (!EMAIL_RE.test(trimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid email address (for example, name@example.com).');
      return;
    }

    if (!consent) {
      setStatus('error');
      setFeedback('Please confirm your consent to receive updates before subscribing.');
      return;
    }

    const endpoint = siteConfig.integrations.newsletterEndpoint?.trim();

    if (!endpoint) {
      setStatus('preview');
      setFeedback(
        'Email validation passed, however no live email marketing endpoint is configured yet. Connect your service URL in src/data/siteConfig.js (integrations.newsletterEndpoint) to activate live subscriptions.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: trimmed, consent: true }),
      });

      if (!response.ok) {
        throw new Error('Unable to complete subscription request.');
      }

      setStatus('success');
      setFeedback('Thank you for subscribing to Couples Health Cafe updates.');
      setEmail('');
      setConsent(false);
    } catch {
      setStatus('error');
      setFeedback(
        'Something went wrong while submitting your subscription. Please try again shortly.'
      );
    }
  };

  return (
    <section className="py-20 sm:py-24 bg-[#FDF4FD] editorial-mesh">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={sectionReveal}
          className="rounded-[2.25rem] glass-panel p-8 sm:p-12 text-center"
        >
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#780247] to-[#E90078] text-white shadow-md">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </div>

          <h2 className="mt-5 text-3xl sm:text-4xl font-bold text-[#301024]">
            Stay Connected With New Releases
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#654558]">
            Receive announcements when new Couples Health Cafe books, reading guides, and
            educational articles are published.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 mx-auto max-w-lg space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Enter your email address"
                autoComplete="email"
                className="flex-1 rounded-full bg-white border border-[#FDB6E2] px-5 py-3.5 text-sm text-[#301024] placeholder:text-[#654558]/60 shadow-sm focus:border-[#E90078] focus:outline-none"
              />
              <motion.button
                type="submit"
                disabled={status === 'submitting'}
                {...buttonMotion}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#780247]/20 disabled:opacity-60"
              >
                <span>{status === 'submitting' ? 'Sending...' : 'Subscribe'}</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </div>

            <label className="flex items-start justify-center gap-2.5 text-left text-xs text-[#654558] cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[#FDB6E2] text-[#E90078] focus:ring-[#E90078]"
              />
              <span>
                I consent to receive book & article updates from Couples Health Cafe and
                have read the{' '}
                <Link
                  to="/privacy-policy"
                  className="font-semibold text-[#780247] underline decoration-[#FDB6E2] hover:text-[#E90078]"
                >
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
          </form>

          <AnimatePresence mode="wait">
            {feedback && (
              <motion.div
                key={status}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                role="status"
                aria-live="polite"
                className={`mx-auto mt-5 max-w-lg rounded-2xl px-4 py-3 text-left text-xs sm:text-sm flex items-start gap-2.5 border ${
                  status === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : status === 'preview'
                      ? 'bg-white border-[#FDB6E2] text-[#780247]'
                      : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                {status === 'success' && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
                )}
                {status === 'preview' && (
                  <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#E90078]" />
                )}
                {status === 'error' && (
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
                )}
                <span>{feedback}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
