import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import { EASE_LUXURY, sectionReveal } from '../animations/motionVariants';

export default function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = testimonials.length;
  const current = testimonials[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section className="py-20 sm:py-24 bg-[#FDF4FD] editorial-mesh">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={sectionReveal}
          className="text-center space-y-3"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#E90078]">
            Reader Reflections
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#301024]">
            What Readers Value Most
          </h2>
          <p className="mx-auto max-w-xl text-sm text-[#654558]">
            Structured testimonial carousel ready for verified reader feedback.
          </p>
        </motion.div>

        <div className="mt-10 relative">
          <div className="rounded-[2rem] bg-white border border-[#FDB6E2]/70 p-7 sm:p-11 card-elevated">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FDF4FD] border border-[#FDB6E2] text-[#E90078]">
                <Quote className="h-5 w-5" aria-hidden="true" />
              </span>

              {current.isSample && (
                <span className="rounded-full bg-[#FDF4FD] border border-[#FDB6E2] px-3.5 py-1 text-xs font-semibold text-[#780247]">
                  Sample Placeholder — Replace With Verified Review Before Publication
                </span>
              )}
            </div>

            <div className="min-h-[160px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.32, ease: EASE_LUXURY }}
                  className="w-full space-y-6"
                >
                  <blockquote className="font-[var(--font-display)] text-xl sm:text-2xl leading-relaxed text-[#301024]">
                    “{current.quote}”
                  </blockquote>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-[#FDB6E2]/45">
                    <div>
                      <p className="text-sm font-bold text-[#780247]">{current.name}</p>
                      <p className="text-xs text-[#654558]">{current.context}</p>
                    </div>

                    {current.bookTitle && (
                      <Link
                        to={`/books/${current.bookId}`}
                        className="inline-flex items-center rounded-full bg-[#FDF4FD] border border-[#FDB6E2]/80 px-4 py-1.5 text-xs font-semibold text-[#780247] hover:bg-[#FCE6F7] transition-colors"
                      >
                        Book: {current.bookTitle}
                      </Link>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonials">
              {testimonials.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show testimonial ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-8 bg-gradient-to-r from-[#780247] to-[#E90078]'
                      : 'w-2.5 bg-[#FDB6E2] hover:bg-[#E90078]/60'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#FDB6E2] text-[#780247] shadow-sm hover:bg-[#FDF4FD] transition-colors"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#FDB6E2] text-[#780247] shadow-sm hover:bg-[#FDF4FD] transition-colors"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
