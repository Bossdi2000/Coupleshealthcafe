import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import SEO from '../components/SEO';
import WhatWeDo from '../components/WhatWeDo';
import WhyChooseUs from '../components/WhyChooseUs';
import FinalCTA from '../components/FinalCTA';
import { pageTransition } from '../animations/motionVariants';

export default function WhatWeDoPage() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <SEO
        title="What We Do"
        path="/what-we-do"
        description="Discover how Couples Health Cafe creates books, relationship guides, and educational reading resources for couples and women."
      />

      <section className="relative overflow-hidden bg-[#FDF4FD] editorial-mesh pt-32 pb-14 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#780247]">
            <BookOpen className="h-3.5 w-3.5 text-[#E90078]" aria-hidden="true" />
            <span>Educational Publishing</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#301024]">
            What We Do at Couples Health Cafe
          </h1>
          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#654558]">
            We focus on book writing, educational publishing, and thoughtful reading
            resources crafted specifically for couples and women.
          </p>
        </div>
      </section>

      <WhatWeDo />
      <WhyChooseUs />
      <FinalCTA />
    </motion.div>
  );
}
