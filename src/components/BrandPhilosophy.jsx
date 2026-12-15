import { motion } from 'framer-motion';
import { BookHeart, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { sectionReveal } from '../animations/motionVariants';

export default function BrandPhilosophy() {
  const { philosophy } = siteConfig;
  const hasStats = Array.isArray(philosophy.verifiedStats) && philosophy.verifiedStats.length > 0;

  return (
    <section className="relative overflow-hidden py-20 sm:py-24 bg-gradient-to-br from-[#780247] via-[#5E0138] to-[#301024] text-white">
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#E90078]/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#FDB6E2]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={sectionReveal}
          className="rounded-[2.25rem] glass-plum p-8 sm:p-12 lg:p-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#FDB6E2] border border-white/15">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{philosophy.eyebrow}</span>
              </span>

              <blockquote className="font-[var(--font-display)] text-2xl sm:text-4xl font-semibold leading-snug text-white">
                “{philosophy.statement}”
              </blockquote>

              <p className="text-sm sm:text-base leading-relaxed text-white/80 max-w-2xl">
                {philosophy.supportingText}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-center">
              {hasStats ? (
                <div className="grid grid-cols-1 gap-4">
                  {philosophy.verifiedStats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-white/10 border border-white/15 p-5 text-center"
                    >
                      <p className="font-[var(--font-display)] text-3xl font-bold text-[#FDB6E2]">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-wider text-white/80">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl bg-white/10 border border-white/15 p-6 text-center space-y-3">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E90078] to-[#FDB6E2] text-[#301024] shadow-md">
                    <BookHeart className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    Editorial Impact & Care
                  </h3>
                  <p className="text-xs leading-relaxed text-white/75">
                    Verified readership milestones and brand impact highlights can be
                    displayed here once confirmed in{' '}
                    <code className="text-[#FDB6E2]">siteConfig.js</code>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
