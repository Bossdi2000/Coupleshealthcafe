import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Info,
  Mail,
  MessageCircle,
  Send,
  Share2,
} from 'lucide-react';
import SEO from '../components/SEO';
import { siteConfig } from '../data/siteConfig';
import { buttonMotion, pageTransition } from '../animations/motionVariants';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | preview | error
  const [feedback, setFeedback] = useState('');

  const { contact, integrations } = siteConfig;
  const activeSocials = contact.socialLinks.filter((s) => Boolean(s.url));

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_RE.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== 'idle') setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedback('Please review the highlighted fields before submitting.');
      return;
    }

    const endpoint = integrations.contactEndpoint?.trim();
    if (!endpoint) {
      setStatus('preview');
      setFeedback(
        'Form validation succeeded, however no live backend/form service endpoint is connected yet. Add your form endpoint in src/data/siteConfig.js (integrations.contactEndpoint) before publishing.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setStatus('success');
      setFeedback(
        'Thank you for reaching out to Couples Health Cafe. Your message has been sent.'
      );
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
      setFeedback(
        'Unable to send your message right now. Please try again later or use an alternative contact option.'
      );
    }
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <SEO
        title="Contact Us"
        path="/contact"
        description="Get in touch with Couples Health Cafe regarding our books, educational resources, or general inquiries."
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#FDF4FD] editorial-mesh pt-32 pb-14 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#780247]">
            <Mail className="h-3.5 w-3.5 text-[#E90078]" aria-hidden="true" />
            <span>Get In Touch</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#301024]">
            Contact Couples Health Cafe
          </h1>
          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#654558]">
            Have a question about our books, bulk book inquiries, or educational content?
            Send us a message or connect via our official channels once configured.
          </p>
        </div>
      </section>

      {/* Form + Channels Grid */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[2rem] bg-[#FDF4FD]/75 border border-[#FDB6E2]/70 p-6 sm:p-10 card-elevated">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#301024]">
                  Send a Message
                </h2>
                <p className="mt-2 text-sm text-[#654558]">
                  Complete the fields below. All inputs include validation and clear
                  submission feedback.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#780247] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={handleChange('name')}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Your name"
                        className={`w-full rounded-2xl bg-white border px-4 py-3 text-sm text-[#301024] focus:outline-none ${
                          errors.name
                            ? 'border-rose-400 focus:border-rose-500'
                            : 'border-[#FDB6E2] focus:border-[#E90078]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#780247] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@example.com"
                        className={`w-full rounded-2xl bg-white border px-4 py-3 text-sm text-[#301024] focus:outline-none ${
                          errors.email
                            ? 'border-rose-400 focus:border-rose-500'
                            : 'border-[#FDB6E2] focus:border-[#E90078]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#780247] mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange('subject')}
                      aria-invalid={Boolean(errors.subject)}
                      placeholder="How can we help?"
                      className={`w-full rounded-2xl bg-white border px-4 py-3 text-sm text-[#301024] focus:outline-none ${
                        errors.subject
                          ? 'border-rose-400 focus:border-rose-500'
                          : 'border-[#FDB6E2] focus:border-[#E90078]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-rose-600">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#780247] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange('message')}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Write your message here..."
                      className={`w-full rounded-2xl bg-white border px-4 py-3 text-sm text-[#301024] focus:outline-none resize-y ${
                        errors.message
                          ? 'border-rose-400 focus:border-rose-500'
                          : 'border-[#FDB6E2] focus:border-[#E90078]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-600">{errors.message}</p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === 'submitting'}
                    {...buttonMotion}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#780247]/20 disabled:opacity-60"
                  >
                    <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </motion.button>

                  <AnimatePresence mode="wait">
                    {feedback && (
                      <motion.div
                        key={status}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        role="status"
                        aria-live="polite"
                        className={`rounded-2xl px-4 py-3 text-xs sm:text-sm flex items-start gap-2.5 border ${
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
                </form>
              </div>
            </div>

            {/* Direct Channels Panel */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[2rem] bg-white border border-[#FDB6E2]/70 p-7 card-elevated space-y-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FDF4FD] border border-[#FDB6E2] text-[#E90078]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-[#301024]">WhatsApp Contact</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#654558]">
                    {contact.whatsappUrl
                      ? 'Connect directly with Couples Health Cafe on WhatsApp.'
                      : 'Official WhatsApp contact link will appear here once supplied by Couples Health Cafe.'}
                  </p>
                </div>
                {contact.whatsappUrl ? (
                  <a
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#780247] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#520031] transition-colors"
                  >
                    <span>Message on WhatsApp</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-block rounded-full bg-[#FDF4FD] border border-[#FDB6E2] px-4 py-2 text-xs font-semibold text-[#780247]">
                    WhatsApp Link Pending Setup
                  </span>
                )}
              </div>

              <div className="rounded-[2rem] bg-white border border-[#FDB6E2]/70 p-7 card-elevated space-y-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FDF4FD] border border-[#FDB6E2] text-[#780247]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-[#301024]">Official Email</h2>
                  {contact.email ? (
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-2 inline-block text-sm font-semibold text-[#E90078] hover:underline"
                    >
                      {contact.email}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-[#654558]">
                      Email address pending brand setup in{' '}
                      <code className="text-[#780247]">src/data/siteConfig.js</code>.
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-[2rem] bg-gradient-to-br from-[#780247] to-[#520031] text-white p-7 card-elevated space-y-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-[#FDB6E2]">
                  <Share2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-white">Social Channels</h2>
                  <p className="mt-2 text-sm text-white/80">
                    {activeSocials.length > 0
                      ? 'Follow Couples Health Cafe for book releases and reading insights.'
                      : 'Official social media links will be listed here as soon as supplied.'}
                  </p>
                </div>
                {activeSocials.length > 0 ? (
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {activeSocials.map((s) => (
                      <a
                        key={s.id}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25 transition-colors"
                      >
                        <span>{s.label}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <span className="inline-block rounded-full bg-white/12 border border-white/20 px-4 py-1.5 text-xs font-semibold text-[#FDB6E2]">
                    Social Links Pending Setup
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
