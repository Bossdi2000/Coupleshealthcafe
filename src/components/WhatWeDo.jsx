import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight, Compass, HeartHandshake, Library, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { EASE_LUXURY, sectionReveal } from '../animations/motionVariants';

const iconMap = {
  HeartHandshake,
  Sparkles,
  BookOpen,
  Compass,
  Library,
};

export default function WhatWeDo() {
  const { whatWeDo } = siteConfig;
  const items = whatWeDo.items || [];
  const [idx, setIdx] = useState(0);

  const active = useMemo(() => items[idx], [items, idx]);

  const prev = () => setIdx((v) => (v - 1 + items.length) % items.length);
  const next = () => setIdx((v) => (v + 1) % items.length);

  if (!active) return null;
  const Icon = iconMap[active.icon] || BookOpen;

  return (
    <section id="what-we-do" className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={sectionReveal}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#E90078]">
              {whatWeDo.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#301024]">
              {whatWeDo.title}
            </h2>
            <p className="text-base text-[#654558]">{whatWeDo.subtitle}</p>
          </div>

          <p className="max-w-sm rounded-2xl glass-panel px-4 py-3 text-xs leading-relaxed text-[#654558]">
            {whatWeDo.scopeNote}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7">
            <div className="relative rounded-[2rem] bg-[#FDF4FD] border border-[#FDB6E2]/70 p-5 sm:p-7 overflow-hidden">
              <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#FDB6E2]/35 to-transparent" aria-hidden="true" />
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#780247]">
                  Book view
                </p>
                <p className="text-xs text-[#654558]">
                  {idx + 1} / {items.length}
                </p>
              </div>

              <div className="mt-5 min-h-[220px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, rotateY: -10, x: 10 }}
                    animate={{ opacity: 1, rotateY: 0, x: 0 }}
                    exit={{ opacity: 0, rotateY: 10, x: -10 }}
                    transition={{ duration: 0.35, ease: EASE_LUXURY }}
                    className="rounded-2xl bg-white/80 border border-[#FDB6E2]/60 p-6 sm:p-7 shadow-sm"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#780247] to-[#E90078] text-white shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-xl sm:text-2xl font-bold text-[#301024]">
                      {active.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#654558]">
                      {active.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={prev}
                  className="inline-flex items-center gap-2 rounded-full bg-white border border-[#FDB6E2] px-4 py-2 text-xs sm:text-sm font-semibold text-[#780247] hover:bg-[#FCE6F7] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[2rem] glass-panel p-5 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E90078]">
                Chapters
              </p>
              <div className="mt-4 space-y-2">
                {items.map((it, i) => {
                  const activeRow = i === idx;
                  return (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => setIdx(i)}
                      className={`w-full text-left rounded-2xl px-4 py-3 border transition-colors ${
                        activeRow
                          ? 'bg-white/80 border-[#E90078]/30 text-[#780247]'
                          : 'bg-white/40 border-[#FDB6E2]/40 text-[#301024] hover:bg-white/70'
                      }`}
                    >
                      <p className="text-sm font-semibold">{it.title}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
