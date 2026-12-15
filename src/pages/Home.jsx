import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import BrandIntro from '../components/BrandIntro';
import MissionVision from '../components/MissionVision';
import WhatWeDo from '../components/WhatWeDo';
import BrandPhilosophy from '../components/BrandPhilosophy';
import ResourcesPreview from '../components/ResourcesPreview';
import Newsletter from '../components/Newsletter';
import FAQ from '../components/FAQ';
import FinalCTA from '../components/FinalCTA';
import { pageTransition } from '../animations/motionVariants';
import { siteConfig } from '../data/siteConfig';

export default function Home() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.brand.name,
    url: siteConfig.brand.siteUrl,
    description: siteConfig.brand.tagline,
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <SEO
        path="/"
        description="Couples Health Cafe is a book-writing and educational brand dedicated to thoughtful reading, connection, and personal growth for couples and women."
        schema={organizationSchema}
      />

      <Hero />
      <BrandIntro />
      <MissionVision />
      <WhatWeDo />
      <BrandPhilosophy />
      <ResourcesPreview />
      <Newsletter />
      <FAQ />
      <FinalCTA />
    </motion.div>
  );
}
