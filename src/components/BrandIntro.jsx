import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import brandIntroImg from '../assets/brand-intro.svg';
import { siteConfig } from '../data/siteConfig';
import { buttonMotion, sectionReveal } from '../animations/motionVariants';

export default function BrandIntro() {
  const { brandIntro } = siteConfig;

  return (
    <section className="relative py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={sectionReveal}
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
        >
          {/* Editorial Artwork Column */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative rounded-[2rem] bg-gradient-to-br from-[#FDF4FD] to-[#FCE4F5] p-4 shadow-xl shadow-[#780247]/10 ring-1 ring-[#FDB6E2]/60">
              <img
                src={brandIntroImg}
                alt="Open editorial book and botanical stationery representing Couples Health Cafe"
                loading="lazy"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#E90078]">
              {brandIntro.eyebrow}
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-[#301024]">
              {brandIntro.title}
            </h2>

            <div className="space-y-4 text-base leading-relaxed text-[#654558]">
              {brandIntro.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-3">
              <motion.div {...buttonMotion} className="inline-block">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#780247] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#780247]/20 hover:bg-[#520031] transition-colors"
                >
                  <span>{brandIntro.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 text-[#FDB6E2]" aria-hidden="true" />
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
