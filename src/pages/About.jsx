import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, HeartHandshake, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import MissionVision from '../components/MissionVision';
import FinalCTA from '../components/FinalCTA';
import brandIntroImg from '../assets/brand-intro.svg';
import { siteConfig } from '../data/siteConfig';
import {
  buttonMotion,
  pageTransition,
  sectionReveal,
  staggerContainer,
  staggerItem,
} from '../animations/motionVariants';

export default function About() {
  const { aboutPage } = siteConfig;

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <SEO
        title="About Us"
        path="/about"
        description="Learn about Couples Health Cafe—our purpose, mission, vision, values, and commitment to educational books for couples and women."
      />

      {/* Editorial Page Hero */}
      <section className="relative overflow-hidden bg-[#FDF4FD] editorial-mesh pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#780247]">
            <Sparkles className="h-3.5 w-3.5 text-[#E90078]" aria-hidden="true" />
            <span>{aboutPage.eyebrow}</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#301024]">
            {aboutPage.title}
          </h1>
          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#654558]">
            {aboutPage.subtitle}
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={sectionReveal}
            className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#301024]">
                {aboutPage.storyHeading}
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-[#654558]">
                {aboutPage.storyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="pt-2">
                <motion.div {...buttonMotion} className="inline-block">
                  <Link
                    to="/books"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#780247] to-[#E90078] px-7 py-3.5 text-sm font-semibold text-white shadow-md"
                  >
                    <span>Explore Our Books</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </motion.div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[2rem] bg-gradient-to-br from-[#FDF4FD] to-[#FCE4F5] p-4 shadow-xl shadow-[#780247]/10 ring-1 ring-[#FDB6E2]/60">
                <img
                  src={brandIntroImg}
                  alt="Couples Health Cafe editorial reading experience"
                  className="w-full h-auto rounded-2xl object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <MissionVision />

      {/* Who We Serve & Approach */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="max-w-2xl space-y-3">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#E90078]">
                Our Audience
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#301024]">
                Who We Serve
              </h2>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              variants={staggerContainer}
              className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {aboutPage.whoWeServe.map((item) => (
                <motion.div
                  key={item.title}
                  variants={staggerItem}
                  className="rounded-3xl bg-[#FDF4FD]/80 border border-[#FDB6E2]/65 p-7 card-elevated"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-[#FDB6E2] text-[#E90078] shadow-sm">
                    <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-[#301024]">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#654558]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="rounded-[2rem] bg-gradient-to-br from-[#FDF4FD] to-white border border-[#FDB6E2]/70 p-8 sm:p-12 card-elevated">
            <div className="max-w-2xl space-y-2 mb-8">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#E90078]">
                How We Write & Publish
              </span>
              <h2 className="text-3xl font-bold text-[#301024]">Our Approach</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {aboutPage.approachPoints.map((point) => (
                <div key={point.title} className="space-y-2">
                  <div className="flex items-center gap-2 text-[#780247] font-bold">
                    <CheckCircle2 className="h-5 w-5 text-[#E90078] shrink-0" aria-hidden="true" />
                    <h3 className="text-lg font-bold text-[#301024]">{point.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#654558] pl-7">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </motion.div>
  );
}
