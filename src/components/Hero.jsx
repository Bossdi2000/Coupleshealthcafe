import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Heart } from 'lucide-react';
import heroArtwork from '../assets/hero-editorial.svg';
import logoImg from '../assets/couples-health-cafe-logo.jpg';
import { siteConfig } from '../data/siteConfig';
import {
  buttonMotion,
  floatGentle,
  floatSlow,
  heroImageVariants,
  heroTextVariants,
} from '../animations/motionVariants';

export default function Hero() {
  const { hero } = siteConfig;

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
      {/* Background image */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1920&q=80"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FDF4FD]/95 via-[#FDF4FD]/90 to-[#FCE4F5]/80" />
        <div className="absolute inset-0 editorial-mesh opacity-80" />
      </div>

      <div
        className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-[#FDB6E2]/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-20 -right-24 h-[26rem] w-[26rem] rounded-full bg-[#E90078]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            {hero.eyebrow ? (
              <motion.div
                custom={0}
                initial="hidden"
                animate="visible"
                variants={heroTextVariants}
                className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#780247]"
              >
                <span>{hero.eyebrow}</span>
              </motion.div>
            ) : null}

            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={heroTextVariants}
              className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.12] tracking-tight text-[#301024]"
            >
              {hero.headline}
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              animate="visible"
              variants={heroTextVariants}
              className="text-base sm:text-lg leading-relaxed text-[#654558] max-w-xl"
            >
              {hero.subheadline}
            </motion.p>

            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={heroTextVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
            >
              <motion.div {...buttonMotion}>
                <Link
                  to="/books"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#780247]/25 hover:shadow-xl hover:shadow-[#E90078]/30 transition-shadow"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>{hero.primaryCta}</span>
                </Link>
              </motion.div>

              <motion.div {...buttonMotion}>
                <Link
                  to="/about"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full glass-panel px-7 py-3.5 text-sm sm:text-base font-semibold text-[#780247] hover:bg-white transition-colors"
                >
                  <span>{hero.secondaryCta}</span>
                  <ArrowRight className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Glassmorphism Brand Signature Strip */}
            <motion.div
              custom={4}
              initial="hidden"
              animate="visible"
              variants={heroTextVariants}
              className="pt-4 flex flex-wrap items-center gap-4"
            >
              <div className="inline-flex items-center gap-3 rounded-2xl glass-panel px-4 py-2.5">
                <img
                  src={logoImg}
                  alt="Couples Health Cafe official mark"
                  className="h-10 w-10 rounded-xl object-cover ring-1 ring-[#FDB6E2]"
                />
                <div className="text-xs leading-snug">
                  <p className="font-semibold text-[#780247]">Couples Health Cafe</p>
                  <p className="text-[#654558]">Editorial Books & Reading Resources</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Visual Composition Column */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={heroImageVariants}
              className="relative mx-auto max-w-xl"
            >
              <div className="relative overflow-hidden rounded-[2rem] bg-white/60 p-3 shadow-2xl shadow-[#780247]/15 ring-1 ring-[#FDB6E2]/80">
                <img
                  src={heroArtwork}
                  alt="Editorial hardcover books and warm teacup illustration for Couples Health Cafe"
                  className="w-full h-auto rounded-[1.5rem] object-cover"
                />
              </div>

              {/* Floating Glassmorphism Panel 1 */}
              <motion.div
                variants={floatSlow}
                animate="animate"
                className="hidden sm:flex items-center gap-3 absolute -top-5 -left-4 lg:-left-8 rounded-2xl glass-panel px-4 py-3 max-w-[230px]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#780247] to-[#E90078] text-white shadow-sm">
                  <Heart className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#301024]">
                    {hero.floatingHighlights[0].title}
                  </p>
                  <p className="text-[11px] text-[#654558]">
                    {hero.floatingHighlights[0].detail}
                  </p>
                </div>
              </motion.div>

              {/* Floating Glassmorphism Panel 2 */}
              <motion.div
                variants={floatGentle}
                animate="animate"
                className="hidden sm:flex items-center gap-3 absolute -bottom-5 -right-3 lg:-right-6 rounded-2xl glass-panel px-4 py-3 max-w-[240px]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDF4FD] border border-[#FDB6E2] text-[#E90078]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#301024]">
                    {hero.floatingHighlights[1].title}
                  </p>
                  <p className="text-[11px] text-[#654558]">
                    {hero.floatingHighlights[1].detail}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
