import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { resources } from '../data/resources';
import ResourceCard from './ResourceCard';
import {
  buttonMotion,
  sectionReveal,
  staggerContainer,
} from '../animations/motionVariants';

export default function ResourcesPreview() {
  const previewArticles = resources.slice(0, 3);

  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={sectionReveal}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#E90078]">
              Educational Resources
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#301024]">
              Reading Insights & Articles
            </h2>
            <p className="text-base text-[#654558]">
              Thoughtful educational articles and companion perspectives for couples and
              women.
            </p>
          </div>

          <motion.div {...buttonMotion} className="shrink-0">
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 rounded-full bg-[#FDF4FD] border border-[#FDB6E2] px-6 py-3 text-sm font-semibold text-[#780247] hover:bg-[#FCE6F7] transition-colors"
            >
              <span>All Resources</span>
              <ArrowRight className="h-4 w-4 text-[#E90078]" aria-hidden="true" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {previewArticles.map((article) => (
            <ResourceCard key={article.id} article={article} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
