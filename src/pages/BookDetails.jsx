import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  CreditCard,
  Download,
  Eye,
  ShieldCheck,
  Timer,
  Users,
  X,
} from 'lucide-react';
import SEO from '../components/SEO';
import BookCard from '../components/BookCard';
import { getBooks } from '../data/booksStore';
import {
  buttonMotion,
  EASE_LUXURY,
  pageTransition,
  staggerContainer,
} from '../animations/motionVariants';

export default function BookDetails() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [paid, setPaid] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);

  const books = useMemo(() => getBooks(), []);
  const book = books.find((b) => b.id === id);

  useEffect(() => {
    if (searchParams.get('checkout') === '1') setCheckoutOpen(true);
  }, [searchParams]);

  useEffect(() => {
    if (!checkoutOpen || paid) return undefined;
    const t = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [checkoutOpen, paid]);

  const countdownLabel = useMemo(() => {
    const m = Math.floor(secondsLeft / 60)
      .toString()
      .padStart(2, '0');
    const s = (secondsLeft % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }, [secondsLeft]);

  const openCheckout = () => {
    setCheckoutOpen(true);
    setSearchParams({ checkout: '1' }, { replace: true });
  };

  const closeCheckout = () => {
    setCheckoutOpen(false);
    setSearchParams({}, { replace: true });
  };

  const confirmPayment = () => {
    setPaid(true);
  };

  if (!book) {
    return (
      <motion.div
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
        className="pt-36 pb-24 px-4 text-center"
      >
        <SEO title="Book Not Found" path={`/books/${id || ''}`} />
        <div className="mx-auto max-w-lg rounded-3xl bg-white border border-[#FDB6E2] p-10 card-elevated space-y-4">
          <h1 className="text-3xl font-bold text-[#301024]">Book Not Found</h1>
          <p className="text-sm text-[#654558]">
            We couldn’t find the book you were looking for. It may have been updated or
            moved in our catalog.
          </p>
          <Link
            to="/books"
            className="inline-flex items-center gap-2 rounded-full bg-[#780247] px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Books Gallery</span>
          </Link>
        </div>
      </motion.div>
    );
  }

  const hasPreviewUrl = Boolean(book.previewUrl && book.previewUrl.trim().length > 0);

  const relatedBooks = books
    .filter((b) => b.id !== book?.id)
    .sort((a, b) => (a.category === book?.category ? -1 : b.category === book?.category ? 1 : 0))
    .slice(0, 3);

  const bookSchema = {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: book.title,
    author: {
      '@type': 'Person',
      name: book.author,
    },
    description: book.shortDescription,
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <SEO
        title={book.title}
        path={`/books/${book.id}`}
        description={book.shortDescription}
        type="book"
        schema={bookSchema}
      />

      <section className="pt-28 pb-16 sm:pt-32 sm:pb-24 bg-[#FDF4FD] editorial-mesh">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              to="/books"
              className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-2 text-xs sm:text-sm font-semibold text-[#780247] hover:bg-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
              <span>Back to Books Gallery</span>
            </Link>
          </div>

          <div className="rounded-[2.25rem] bg-white border border-[#FDB6E2]/70 p-6 sm:p-10 lg:p-12 card-elevated">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Large Book Cover */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-gradient-to-b from-[#FDF4FD] to-[#FCE4F5] p-6 sm:p-8 border border-[#FDB6E2]/60">
                  <div className="relative mx-auto aspect-[3/4] max-w-xs overflow-hidden rounded-2xl shadow-2xl shadow-[#780247]/20 ring-1 ring-[#780247]/10">
                    <img
                      src={book.coverImage}
                      alt={`Book cover for ${book.title}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Book Details */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#FDF4FD] border border-[#FDB6E2] px-3.5 py-1 text-xs font-semibold text-[#780247]">
                    {book.category}
                  </span>
                  {book.isSampleEntry && (
                    <span className="rounded-full bg-[#E90078]/10 px-3.5 py-1 text-xs font-semibold text-[#E90078]">
                      Sample Catalog Entry — Editable in src/data/books.js
                    </span>
                  )}
                </div>

                <div>
                  <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-[#301024]">
                    {book.title}
                  </h1>
                  <p className="mt-2 text-sm font-medium text-[#654558]">
                    By <span className="text-[#780247] font-semibold">{book.author}</span>
                  </p>
                </div>

                <div className="space-y-3">
                  <h2 className="text-lg font-bold text-[#301024]">Book Overview</h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#654558]">
                    {book.fullDescription}
                  </p>
                </div>

                {/* What Readers Can Expect */}
                {Array.isArray(book.whatToExpect) && book.whatToExpect.length > 0 && (
                  <div className="rounded-2xl bg-[#FDF4FD]/80 border border-[#FDB6E2]/60 p-5 space-y-3">
                    <h2 className="text-base font-bold text-[#301024]">
                      What Readers Can Expect
                    </h2>
                    <ul className="space-y-2">
                      {book.whatToExpect.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[#654558]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 text-[#E90078] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Who the book is intended for */}
                {book.intendedFor && (
                  <div className="flex items-start gap-3 rounded-2xl border border-[#FDB6E2]/60 bg-white p-4">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FDF4FD] text-[#780247]">
                      <Users className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-sm font-bold text-[#301024]">
                        Who This Book Is Intended For
                      </h2>
                      <p className="mt-1 text-sm text-[#654558]">{book.intendedFor}</p>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
                  <motion.div {...buttonMotion}>
                    <button
                      type="button"
                      onClick={openCheckout}
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#780247]/20 hover:shadow-lg transition-shadow"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Book</span>
                    </button>
                  </motion.div>

                  {hasPreviewUrl ? (
                    <motion.div {...buttonMotion}>
                      <a
                        href={book.previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full glass-panel px-6 py-3.5 text-sm font-semibold text-[#780247] hover:bg-white transition-colors"
                      >
                        <Eye className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
                        <span>View External Preview</span>
                      </a>
                    </motion.div>
                  ) : (
                    <motion.div {...buttonMotion}>
                      <button
                        type="button"
                        onClick={() => setPreviewOpen(true)}
                        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full glass-panel px-6 py-3.5 text-sm font-semibold text-[#780247] hover:bg-white transition-colors"
                      >
                        <BookOpen className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
                        <span>Read Sample Note</span>
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Books */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#301024]">
              More From Our Collection
            </h2>
            <Link
              to="/books"
              className="text-sm font-semibold text-[#780247] hover:text-[#E90078] transition-colors"
            >
              View All Books →
            </Link>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {relatedBooks.map((item) => (
              <BookCard key={item.id} book={item} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Book Sample Preview Modal */}
      <AnimatePresence>
        {previewOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewOpen(false)}
              className="fixed inset-0 bg-[#301024]/50 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="preview-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_LUXURY }}
              className="relative z-10 w-full max-w-lg rounded-3xl glass-panel p-6 sm:p-8 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">
                    Book Preview Placeholder
                  </span>
                  <h3 id="preview-modal-title" className="mt-1 text-2xl font-bold text-[#301024]">
                    {book.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close preview modal"
                  className="rounded-full bg-white/70 p-2 text-[#780247] hover:bg-white transition-colors"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="text-sm leading-relaxed text-[#654558]">
                {book.fullDescription}
              </p>
              <p className="rounded-2xl bg-white/60 border border-[#FDB6E2]/60 p-4 text-xs leading-relaxed text-[#780247]">
                Brand owner note: Add a <code className="font-semibold">previewUrl</code>{' '}
                or chapter excerpt in <code className="font-semibold">src/data/books.js</code>{' '}
                to share a full sample chapter with visitors.
              </p>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  className="rounded-full bg-[#780247] px-5 py-2 text-sm font-semibold text-white hover:bg-[#520031] transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Checkout / Payment Modal */}
      <AnimatePresence>
        {checkoutOpen && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCheckout}
              className="fixed inset-0 bg-[#301024]/50 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="checkout-modal-title"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.25, ease: EASE_LUXURY }}
              className="relative z-10 w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl glass-panel border border-[#FDB6E2]/70 shadow-2xl"
            >
              <div className="p-5 sm:p-7 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-[#E90078]">
                      Secure Checkout
                    </span>
                    <h3 id="checkout-modal-title" className="mt-1 text-xl sm:text-2xl font-bold text-[#301024]">
                      Download “{book.title}”
                    </h3>
                    <p className="mt-1 text-xs text-[#654558]">Choose a payment method to continue.</p>
                  </div>
                  <button
                    type="button"
                    onClick={closeCheckout}
                    aria-label="Close checkout"
                    className="rounded-full bg-white/70 p-2 text-[#780247] hover:bg-white transition-colors"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-white/60 border border-[#FDB6E2]/60 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs text-[#654558]">
                    <Timer className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
                    <span>Payment window</span>
                  </div>
                  <span className="text-sm font-bold text-[#780247] tabular-nums">{countdownLabel}</span>
                </div>

                {!paid ? (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <motion.button
                        type="button"
                        {...buttonMotion}
                        onClick={confirmPayment}
                        className="w-full rounded-2xl bg-white/80 border border-[#FDB6E2]/70 px-4 py-4 text-left hover:bg-white transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-[#301024]">Paystack</span>
                          <CreditCard className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
                        </div>
                        <p className="mt-1 text-xs text-[#654558]">Card, bank transfer, USSD (demo)</p>
                      </motion.button>

                      <motion.button
                        type="button"
                        {...buttonMotion}
                        onClick={confirmPayment}
                        className="w-full rounded-2xl bg-white/80 border border-[#FDB6E2]/70 px-4 py-4 text-left hover:bg-white transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-[#301024]">OPay</span>
                          <CreditCard className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
                        </div>
                        <p className="mt-1 text-xs text-[#654558]">Wallet / transfer (demo)</p>
                      </motion.button>
                    </div>

                    <div className="rounded-2xl bg-[#FDF4FD]/80 border border-[#FDB6E2]/60 p-4 text-xs text-[#654558] leading-relaxed">
                      <div className="flex items-start gap-2">
                        <ShieldCheck className="h-4 w-4 text-[#780247] mt-0.5" aria-hidden="true" />
                        <p>
                          Demo checkout UI (no real payment yet). Connect Paystack/OPay keys and verification on the backend before production.
                        </p>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      {...buttonMotion}
                      onClick={confirmPayment}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#780247]/20"
                    >
                      <span>I’ve Paid (Demo)</span>
                    </motion.button>
                  </>
                ) : (
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900">
                      Payment confirmed (demo). Your download is ready.
                    </div>
                    <motion.button
                      type="button"
                      {...buttonMotion}
                      onClick={() => {
                        // Placeholder: replace with real secure download link after verified payment
                        alert('Demo download: connect a verified download endpoint.');
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#780247]/20"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Now</span>
                    </motion.button>
                    <p className="text-[11px] text-[#654558] text-center">
                      For production: only enable download after server-side payment verification.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
