import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buttonMotion, sectionReveal } from '../animations/motionVariants';

export default function FinalCTA() {
  const { finalCta } = siteConfig;

  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={sectionReveal}
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#780247] via-[#A3025E] to-[#E90078] px-6 py-14 sm:px-12 sm:py-20 text-center text-white shadow-2xl shadow-[#780247]/25"
        >
          <div
            className="pointer-events-none absolute -top-24 -left-16 h-64 w-64 rounded-full bg-[#FDB6E2]/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-white/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-3xl space-y-6">
            <h2 className="text-3xl sm:text-5xl font-bold leading-tight text-white">
              {finalCta.headline}
            </h2>
            <p className="mx-auto max-w-2xl text-sm sm:text-lg leading-relaxed text-white/85">
              {finalCta.subtext}
            </p>
            <div className="pt-2 flex justify-center">
              <motion.div {...buttonMotion}>
                <Link
                  to="/books"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm sm:text-base font-bold text-[#780247] shadow-lg hover:bg-[#FDF4FD] transition-colors"
                >
                  <BookOpen className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
                  <span>{finalCta.buttonLabel}</span>
                  <ArrowRight className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
